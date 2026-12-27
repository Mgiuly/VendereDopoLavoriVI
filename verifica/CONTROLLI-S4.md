# Controlli S4 (27/12/2026) — accessibilità e animazioni

File: `src/pagina.html`, `src/ui.js`, `src/stile-comune.css`, `src/stile.css`, compilati in `vendere-dopo-lavori.html`.

## Accessibilità e UX (web-design-guidelines, Vercel)

Prova automatica: axe-core 4 (WCAG 2 A/AA, 2.1 AA, best practice) sulla pagina con risultati aperti, campi fiscali visibili, cappotto e dettagli aperti. Prima: 3 rilievi; dopo le correzioni: **0 violazioni**, contrasto compreso.

Corretti:
- `src/pagina.html` — mancava il landmark `<main>`: il contenitore ora è `<main class="container">` (risolve anche «region»).
- `src/ui.js` — tabella delle due vendite con intestazione vuota: ora «Voce», con `scope="col"` su tutte le intestazioni.
- `src/pagina.html` — campi senza `name` e `autocomplete`: aggiunti `name` e `autocomplete="off"` (zona, m², facciata, prezzo e costi d’acquisto).
- `src/pagina.html` — segnaposto: ora terminano con «…».
- `src/pagina.html` — aggiunto `<meta name="theme-color" content="#0D1F31">`.
- `src/stile.css` — aggiunto `touch-action: manipulation`.

Verificato senza modifiche:
- Ogni controllo ha un’etichetta; radio e caselle condividono l’area di tocco con l’etichetta (min. 44 px).
- Fuoco visibile su tutti i controlli raggiunti con Tab (zona, m², stato, abitazione principale, anno, acquisto entro 5 anni, lavori); `:focus-visible` globale e anello sostitutivo dove `outline: none`.
- Errori con `role="alert"`, fuoco sul campo da correggere, messaggio con l’indicazione di cosa fare; risultati in `aria-live="polite"` con fuoco sul foglio.
- Cifre tabellari su tabelle e importi; `color-scheme: dark`; `<select>` con colori espliciti; zoom non bloccato.

Non applicati, con motivo:
- Formato dei numeri con `Intl.NumberFormat`: per l’italiano Chrome non separa le migliaia a 4 cifre (5028 invece di 5.028); resta il formatore interno, coerente con le utility già pubblicate.
- Link per saltare al contenuto: la pagina non ha navigazione da saltare, il modulo è il primo contenuto.
- Stato nell’indirizzo (URL): non previsto dalla SPEC; i dati restano nel browser.
- Regole di stile inglesi (Title Case, «&», virgolette inglesi): non valgono per il testo italiano (regola di progetto).

## Animazioni (review-animations, checklist da STANDARDS.md)

Movimenti presenti: entrata del foglio risultati, sollevamento e pressione dei pulsanti, transizioni di bordo dei campi, scorrimento verso i risultati.

Corretti:
- `src/stile-comune.css:65` — entrata dei risultati a 500 ms, sopra il limite di 300 ms per l’interfaccia: ora 300 ms (`src/stile.css`), ease-out forte, solo `opacity` e `transform`.
- `src/stile-comune.css:67` — con riduzione del movimento l’entrata era tolta del tutto: ora resta una dissolvenza di 200 ms senza spostamento (la norma chiede movimento ridotto, non zero).
- `src/stile-comune.css:59` — sollevamento al passaggio non limitato ai puntatori fini (sul telefono scatta al tocco): ora solo dentro `@media (hover: hover) and (pointer: fine)`.
- `src/stile-comune.css:59` — nessun riscontro alla pressione: ora `scale(.97)` a 160 ms ease-out.

Verificato senza modifiche:
- Nessun `transition: all`; nessun `ease-in`; nessun `scale(0)`; un solo keyframe, eseguito una volta per calcolo (azione occasionale, non da tastiera ripetuta).
- Lo scorrimento verso i risultati è `smooth` solo senza riduzione del movimento.

`src/stile-comune.css` resta identico alla copia del progetto 02: le correzioni stanno in `src/stile.css`, che viene dopo.
