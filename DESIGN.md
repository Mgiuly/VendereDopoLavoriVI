# DESIGN — Progetto 6, «Vendere ora o dopo i lavori?»

Guida: Impeccable (direzione), con i token vincolanti di `DESIGN-COMUNE.md` v2. Fogli di stile copiati da `02-vendere-o-affittare/src/pagina.html` (`src/stile-comune.css`: stessi token, stessi componenti) più le regole specifiche di questa utility in `src/stile.css`.

- Pannello scuro #0D1F31: domande (la casa, il fisco, i lavori previsti), con le ipotesi dichiarate sotto i campi.
- Foglio bianco: guadagno netto nei due scenari, tabella «Vendere com’è o dopo i lavori» con la riga «di cui imposta sulla plusvalenza», avvisi, classe dell’immobile, da dove vengono i numeri, costo voce per voce, ipotesi, avvertenze.
- Montserrat 600/700 e Open Sans; raggi 16/10/pillola; spaziature 8/16/24/32/48; contenitore 960px.
- Movimento: una sola entrata del foglio risultati (300 ms, ease-out, solo opacità e traslazione; con riduzione del movimento solo dissolvenza 200 ms); pulsanti con pressione `scale(.97)` a 160 ms e sollevamento al passaggio solo con puntatore fine.
- Iframe: classe `embedded` e altezza via `postMessage({source:'gb-calcolatore', type:'height', height})`.
- Stampa: foglio di stile `@media print` su fondo bianco, dettagli voce per voce aperti, pulsante nascosto, riga con data, semestre OMI e URL.

## Controlli dopo la costruzione (S4, 27/12/2026)

- Accessibilità e UX (web-design-guidelines): esito in `verifica/CONTROLLI-S4.md`.
- Animazioni (review-animations, applicata come checklist da STANDARDS.md): esito in `verifica/CONTROLLI-S4.md`.
