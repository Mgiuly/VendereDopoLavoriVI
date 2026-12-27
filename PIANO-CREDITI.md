# PIANO-CREDITI — Progetto 6, «Vendere ora o dopo i lavori?»

Nessun tetto stringente indicato nella SPEC.

| Sosta | Stato | Note |
|---|---|---|
| Piano | fatto (27/12/2026) | piano con soste presentato; procedura permanente di aggiornamento OMI inclusa nella S1 |
| S1 — Dati | approvato (27/12/2026) | FONTI.md: OMI 1° semestre 2026 per 13 zone (fonte Geopoi), Prezzario Veneto 2026 (DGR 486/2026), detrazioni 2026/2027; `tools/aggiorna-omi.mjs` |
| S2 — Motore | chiuso (27/12/2026) | rifatto due volte: regola OMI per copertura, plusvalenza e avvisi; poi fascia «ottimo» solo con ristrutturazione integrale. Ricalcolo a mano di Muse al centesimo; ricalcolo indipendente in Python su a, b, b-bis, d, e-bis con 0 differenze |
| S3 — Interfaccia | approvato (27/12/2026) | allineata al motore definitivo; schermo 1200/390, stampa e iframe verificati |
| S4 — Pre-pubblicazione | fatto (27/12/2026) | controlli di accessibilità (axe: 0 violazioni) e animazioni, DESIGN.md corretto, suite rieseguita, CASI-S2.md rigenerato |
| S4 — Pubblicazione | fatto (27/12/2026), dopo l’OK di Marco | repository pubblico [Mgiuly/VendereDopoLavoriVI](https://github.com/Mgiuly/VendereDopoLavoriVI), commit `1d056092b3f22e0fe6553e19c012398f11c16c10`; pagina: https://rawcdn.githack.com/Mgiuly/VendereDopoLavoriVI/1d056092b3f22e0fe6553e19c012398f11c16c10/vendere-dopo-lavori.html (GET 200, contenuto identico al file locale); verifica attiva di Muse da registrare |

Consumi: non misurabili dall’interno della sessione; da leggere nel pannello Perplexity a ogni sosta.
