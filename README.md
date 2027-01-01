# Excelsior, un secondo

Grafica e codici del GDR Marvel **Excelsior** su ForumFree: https://marvelbackup.forumfree.it/

Il sito vero usa lo stesso codice del prototipo (`prototipo/un-secondo.html`), ma i dati arrivano dal forum: discussioni, schede, messaggi privati, avvisi.

## Cartelle

| Cartella | Che cosa c'è |
|---|---|
| `skin/` | I file che il forum carica: `exc.js`, `exc.css`, `exc-boot.js`, logo e icona |
| `sorgenti/` | Da dove nascono. Si modifica qui, poi `python3 build.py` |
| `forumfree/` | I testi da incollare in Amministrazione |
| `contenuti/` | Discussioni di esempio e lo script che le pubblica, una ogni 40 secondi |
| `prototipo/` | Il prototipo di riferimento e gli script che lo confrontano con il sito |

## Dove va ogni cosa in Amministrazione

- **Codice HTML, in cima**: `forumfree/1-in-cima.html`. Al posto di `@SHA@` va il codice dell'ultimo commit.
- **Colori e stili**: `forumfree/colori-e-stili.css`. Serve alle pagine di errore, dove ForumFree non carica il riquadro HTML.
- **Mobile/App**: `forumfree/mobile.css` nel riquadro dei colori, `forumfree/mobile-home.html` nel riquadro della homepage.

## Porta chiusa

Nel riquadro in cima c'è `LOCK:1`: entra solo lo staff. Per aprire si mette `LOCK:0`, e poi si rendono visibili le sezioni da Gestione sezioni.

## Regole di ForumFree da non rompere

- Il riquadro «Ti potrebbero interessare» e la riga «Powered by ForumFree» non si possono togliere. Qui c'è l'originale, spostato ma sempre visibile.
- Anche il menu di ForumFree (in alto a destra nella skin normale) deve restare raggiungibile: è l'icona nella barra.
- La skin non rilegge da sola la pagina principale: usa l'API, così non gonfia le visite.
- Tra un messaggio e l'altro si aspettano sempre almeno 40 secondi.

## Comandi nei messaggi

Le finestre del sito li scrivono da sole. A mano servono solo per correggere.

`[come Nome]` chi parla · `[con A, B]` chi c'è nella scena · `[tocca a Nome | giorni]` · `[cerco]` cerco qualcuno · `[fine]` scena finita · `[pensa]…[/pensa]` · `[tiro Vigilanza +3 contro 14 | che cosa]` · `[capitolo 2 | titolo]` · `[prenoto Nome]` · `[firma Nome]` solo staff, per gli utenti di esempio
