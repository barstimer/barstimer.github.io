# Bars Timer

© 2026 Bars Timer — Tutti i diritti riservati. Vedi [LICENSE](LICENSE): il codice è visibile ma **non** può essere copiato, modificato o riusato senza permesso scritto.

Timer per **calisthenics** e streetlifting, da usare in palestra o al parco.
App web installabile (PWA): funziona su Android e iPhone, anche senza internet.

**Apri l'app:** https://barstimer.github.io

## Funzioni
- **Timer** stile Tabata Timer: preparazione, work (a tempo o a reps), rest, giri, serie, rest tra le serie.
- **Workout salvati**: crea, modifica, duplica, riordina, elimina.
- **Importa scheda**: incolli la scheda del coach (testo o .txt) e la trasforma in workout.
  Capisce: `GIORNO A:`, `3x5 2'rest`, `(3 +35kg; 45"rest; 3/4 +30kg) x3 giri 2'rest`, `emom 3'`, piramidi `11-9-7-5`, zavorre, rest tipo `2'30"/2'rest`.
- **Durante l'allenamento**: ☰ Scheda per vedere tutti i passi e saltare a uno qualsiasi; ✎ per cambiare testo e tempi al volo (salvati nel workout).
- **Riprendi**: se esci a metà, al ritorno chiede se continuare da dove eri.
- **Rest tra esercizi**: 120 s di default, modificabile per ogni esercizio (anche rest prima).
- **Copia testo**: esporta la scheda aggiornata (es. pesi cambiati) in testo, da salvare fuori o reimportare.
- **Allenamento a schermo intero**: verde preparazione, rosso work, blu rest; beep 3-2-1; tasto FATTO per le serie a reps; schermo sempre acceso.

## Installare sul telefono
- **Android (Chrome):** apri il link → menu ⋮ → *Installa app* / *Aggiungi a schermata Home*.
- **iPhone (Safari):** apri il link → Condividi → *Aggiungi alla schermata Home*.
  Schermo sempre acceso dall'icona Home: iOS 18.4 o successivo. Con l'interruttore silenzioso attivo i beep non si sentono.

I workout sono salvati solo sul telefono (nel browser/app dove li crei).

## File
| File | Cosa fa |
|---|---|
| `index.html` | tutta l'app |
| `manifest.webmanifest` | nome, icone, apertura a schermo intero |
| `sw.js` | funzionamento offline (cambia `VERSION` quando aggiorni l'app) |
| `icon-*.png`, `apple-touch-icon.png` | icone |

## Pubblicazione
Repository `barstimer/barstimer.github.io` → Settings → Pages → *Deploy from a branch* → `main` / `(root)`.


## Diritti
© 2026 Bars Timer. Tutti i diritti riservati. Nessuna licenza d'uso del codice, del nome o del logo è concessa. Vedi [LICENSE](LICENSE).
