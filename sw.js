// Bars Timer – funziona offline. Cambia VERSION a ogni aggiornamento dell'app.
const VERSION = 'bars-timer-v26';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './icon-maskable-512.png', './logo.svg', './fonts/num.woff', './fonts/num2.woff'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // pagina: prima rete (aggiornamenti), se offline la copia salvata
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put('./index.html', c)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  // file e font: prima cache, poi rete (e salva)
  if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); return r;
    })));
  }
});

// Avvisi quando l'app è in background: la pagina manda la lista degli orari, il service worker suona la notifica.
let job = null;
self.addEventListener('message', e => {
  const d = e.data; if (!d || d.t !== 'sched') return;
  if (job) job.stop();
  const ev = Array.isArray(d.ev) ? d.ev : [], o = d.o || null;
  if (!ev.length) {
    e.waitUntil(self.registration.getNotifications({ tag: 'bt' }).then(ns => ns.forEach(n => n.close())));
    return;
  }
  let stopped = false, tid = null, wake = null;
  const me = { stop() { stopped = true; clearTimeout(tid); wake && wake(); } };
  job = me;
  e.waitUntil((async () => {
    for (const x of ev) {
      const w = x.at - Date.now();
      if (w > 0) await new Promise(r => { wake = r; tid = setTimeout(r, w); });
      if (stopped) return;
      await self.registration.showNotification(x.title, { body: x.body || '', tag: 'bt', renotify: true, silent: !!(o && o.silent), vibrate: o && !o.vib ? [] : [400, 200, 400, 200, 400], requireInteraction: false, icon: 'icon-192.png', badge: 'icon-192.png' });
    }
    if (job === me) job = null;
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    const c = cs.find(x => 'focus' in x); return c ? c.focus() : self.clients.openWindow('./');
  }));
});
