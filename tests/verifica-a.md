## Verifica indipendente della CLI (27/12/2026): casi a, b, b-bis, d ed e-bis

Ricalcolo fuori dal motore (`tools/verifica_indipendente.py`, Python con aritmetica decimale): prezzi letti dall’indice del file .ods del Prezzario 2026, quantità, pesi e regola definitiva del cambio di stato trascritti da FONTI.md §5–§6 (sotto 80 interpolazione; da 80 un solo stato; «ottimo» con copertura ≥ 80 e impianto elettrico, termico, bagno, cucina e serramenti). Confronto passaggio per passaggio con il motore.

| Caso | Passaggio | Ricalcolo | Motore | Esito |
|---|---|---|---|---|
| a | Copertura e fascia dopo | 30 → interpolazione | 30 → interpolazione | uguale |
| a | Prezzo oggi | 130000.00 – 155000.00 | 130000.00 – 155000.00 | uguale |
| a | €/m² dopo | 1435.00 – 1805.00 | 1435.00 – 1805.00 | uguale |
| a | Prezzo dopo | 143500.00 – 180500.00 | 143500.00 – 180500.00 | uguale |
| a | Costo IVA compresa | 20096.78 – 26143.17 | 20096.78 – 26143.17 | uguale |
| a | Detrazione su costo min/max | 10048.39 – 13071.59 | 10048.39 – 13071.59 | uguale |
| a | Guadagno resti proprietario | 428.42 – 15451.61 | 428.42 – 15451.61 | uguale |
| a | Guadagno se vendi | -12643.17 – 5403.22 | -12643.17 – 5403.22 | uguale |
| b | Copertura e fascia dopo | 100 → ottimo | 100 → ottimo | uguale |
| b | Prezzo oggi | 59200.00 – 71200.00 | 59200.00 – 71200.00 | uguale |
| b | €/m² dopo | 2700.00 – 3700.00 | 2700.00 – 3700.00 | uguale |
| b | Prezzo dopo | 216000.00 – 296000.00 | 216000.00 – 296000.00 | uguale |
| b | Costo IVA compresa | 53480.75 – 73072.07 | 53480.75 – 73072.07 | uguale |
| b | Detrazione su costo min/max | 26740.38 – 36536.04 | 26740.38 – 36536.04 | uguale |
| b | Guadagno resti proprietario | 120263.97 – 198059.63 | 120263.97 – 198059.63 | uguale |
| b | Guadagno se vendi | 83727.93 – 171319.25 | 83727.93 – 171319.25 | uguale |
| b-bis | Copertura e fascia dopo | 100 → ottimo | 100 → ottimo | uguale |
| b-bis | Prezzo oggi | 140600.00 – 169100.00 | 140600.00 – 169100.00 | uguale |
| b-bis | €/m² dopo | 2700.00 – 3700.00 | 2700.00 – 3700.00 | uguale |
| b-bis | Prezzo dopo | 513000.00 – 703000.00 | 513000.00 – 703000.00 | uguale |
| b-bis | Costo IVA compresa | 112819.36 – 156654.06 | 112819.36 – 156654.06 | uguale |
| b-bis | Detrazione su costo min/max | 48000.00 – 48000.00 | 48000.00 – 48000.00 | uguale |
| b-bis | Guadagno resti proprietario | 263745.94 – 469080.64 | 263745.94 – 469080.64 | uguale |
| b-bis | Guadagno se vendi | 215745.94 – 421080.64 | 215745.94 – 421080.64 | uguale |
| d | Copertura e fascia dopo | 15 → interpolazione | 15 → interpolazione | uguale |
| d | Prezzo oggi | 130000.00 – 155000.00 | 130000.00 – 155000.00 | uguale |
| d | €/m² dopo | 1367.50 – 1677.50 | 1367.50 – 1677.50 | uguale |
| d | Prezzo dopo | 136750.00 – 167750.00 | 136750.00 – 167750.00 | uguale |
| d | Costo IVA compresa | 10056.05 – 14036.39 | 10056.05 – 14036.39 | uguale |
| d | Detrazione su costo min/max | 5028.03 – 7018.20 | 5028.03 – 7018.20 | uguale |
| d | Guadagno resti proprietario | -268.19 – 7721.98 | -268.19 – 7721.98 | uguale |
| d | Guadagno se vendi | -7286.39 – 2693.95 | -7286.39 – 2693.95 | uguale |
| e-bis | Copertura e fascia dopo | 30 → interpolazione | 30 → interpolazione | uguale |
| e-bis | Prezzo oggi | 130000.00 – 155000.00 | 130000.00 – 155000.00 | uguale |
| e-bis | €/m² dopo | 1435.00 – 1805.00 | 1435.00 – 1805.00 | uguale |
| e-bis | Prezzo dopo | 143500.00 – 180500.00 | 143500.00 – 180500.00 | uguale |
| e-bis | Costo IVA compresa | 20096.78 – 26143.17 | 20096.78 – 26143.17 | uguale |
| e-bis | Detrazione su costo min/max | 7234.84 – 9411.54 | 7234.84 – 9411.54 | uguale |
| e-bis | Guadagno resti proprietario | -3231.63 – 12638.06 | -3231.63 – 12638.06 | uguale |
| e-bis | Imposta plusvalenza com’è | 1040.00 – 7540.00 | 1040.00 – 7540.00 | uguale |
| e-bis | Guadagno se vendi | -11603.17 – 3998.38 | -11603.17 – 3998.38 | uguale |

**Differenze trovate: 0.**

Storia: una prima esecuzione (casi a, d, e-bis) aveva trovato 2 differenze sul caso d: detrazione 10.056,05 × 0,5 = 5.028,025, che il motore arrotondava a 5.028,02 per un errore di virgola mobile; corretto l’arrotondamento del motore (metà per eccesso). Estensione a b e b-bis dopo la decisione di Muse del 27/12/2026 sulla fascia «ottimo».
