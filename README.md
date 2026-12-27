# Vendere ora o dopo i lavori? — Vicenza

Utility di Giuliato&Battistin. File unico generato: `vendere-dopo-lavori.html`.

- `src/dati.js` — quotazioni OMI (blocco generato da `tools/aggiorna-omi.mjs`), voci del Prezzario Veneto 2026, quantità, IVA, accessori, detrazione. Ogni valore ha fonte in `FONTI.md`.
- `src/calcolo.js` — funzioni pure; convenzioni di arrotondamento e forchette in testa al file.
- `src/pagina.html`, `src/stile-comune.css` (copiato da 02), `src/stile.css` (regole della scheda), `src/ui.js`.
- `node build.mjs` — genera il file unico; blocca riferimenti esterni diversi da Google Fonts e il lessico vietato.
- `node --test tests/` — suite (aggiornamento OMI, prezzi contro l'indice del Prezzario, casi di prova).
- `node tools/passaggi.mjs` — rigenera `CASI-S2.md` con i passaggi intermedi.
- Aggiornamento semestrale OMI: FONTI.md §1.5.
