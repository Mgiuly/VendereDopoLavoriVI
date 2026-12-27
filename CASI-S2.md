# CASI-S2 — passaggi intermedi per il ricalcolo

Generato da `node tools/passaggi.mjs` con OMI 1° semestre 2026 e Prezzario regionale del Veneto, aggiornamento 2026. Importi in euro.
Arrotondamenti e convenzioni delle forchette: intestazione di `src/calcolo.js`. Forchette solo «minimo» e «massimo» (decisione Muse del 27/12/2026).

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


## Caso a: C1, 100 m², da aggiornare, bagno + serramenti (copertura 30), abitazione principale, 2026

### 1. Prezzi

- Copertura: bagno 15 + serramenti 15 = **30**; cambio di stato: **no, interpolazione** (soglia ≥ 80; «ottimo» solo con impianti, termici, bagno, cucina, serramenti)
- Oggi, OMI normale: 1.300,00–1.550,00 €/m²; stato superiore ottimo: 1.750,00–2.400,00 €/m²
- €/m² dopo i lavori: min 1.300,00 + 0,3 × (1.750,00 − 1.300,00) = 1.435,00; max 1.550,00 + 0,3 × (2.400,00 − 1.550,00) = 1.805,00
- Prezzo oggi: 1.300,00–1.550,00 × 100 = **130.000,00 – 155.000,00**
- Prezzo dopo i lavori: 1.435,00–1.805,00 × 100 = **143.500,00 – 180.500,00**
- Aumento di valore: 143.500,00 − 130.000,00 = 13.500,00; 180.500,00 − 155.000,00 = 25.500,00 → **minimo 13.500,00, massimo 25.500,00**

### 2. Costo lavori (bagni: 2; finestre: ceil(100/12) = 9)

| Lavoro | Codice min / max | u.m. | Quantità | Prezzo min / max | Importo min | Importo max |
|---|---|---|---|---|---|---|
| Bagno | VEN26-01.05.26.a | cad | 8 | 26,88 / 26,88 | 215,04 | 215,04 |
| Bagno | VEN26-01.05.15.00 | m² | 40 | 8,93 / 8,93 | 357,20 | 357,20 |
| Bagno | VEN26-01.05.21.c | m² | 10 | 26,43 / 26,43 | 264,30 | 264,30 |
| Bagno | VEN26-01.13.07.00 | m² | 10 | 26,15 / 26,15 | 261,50 | 261,50 |
| Bagno | VEN26-01.14.04.a / VEN26-01.14.04.b | m² | 50 | 50,64 / 96,44 | 2.532,00 | 4.822,00 |
| Bagno | VEN26-11.03.36.01 / VEN26-11.03.36.02 | cad | 2 | 271,85 / 291,11 | 543,70 | 582,22 |
| Bagno | VEN26-11.03.10.01 / VEN26-11.03.10.02 | cad | 2 | 321,56 / 438,32 | 643,12 | 876,64 |
| Bagno | VEN26-11.03.16.04 / VEN26-11.03.16.05 | cad | 2 | 252,63 / 366,93 | 505,26 | 733,86 |
| Bagno | VEN26-11.03.30.01 / VEN26-11.03.30.02 | cad | 2 | 177,28 / 297,93 | 354,56 | 595,86 |
| Bagno | VEN26-11.03.02.01 | cad | 2 | 225,35 / 225,35 | 450,70 | 450,70 |
| Bagno | VEN26-11.02.11.01 | cad | 2 | 168,41 / 168,41 | 336,82 | 336,82 |
| Bagno | VEN26-11.02.11.02 | cad | 2 | 168,41 / 168,41 | 336,82 | 336,82 |
| Bagno | VEN26-11.02.38.01 | cad | 2 | 328,20 / 328,20 | 656,40 | 656,40 |
| Bagno | VEN26-11.02.03.01 | cad | 2 | 124,92 / 124,92 | 249,84 | 249,84 |
| Bagno | VEN26-11.02.01.01 | cad | 8 | 54,50 / 54,50 | 436,00 | 436,00 |
| Bagno | VEN26-11.03.33.02 / VEN26-11.03.33.07 | m | 16 | 10,47 / 26,57 | 167,52 | 425,12 |
| **Bagno — totale** | | | | | **8.310,78** | **11.600,32** |
| Serramenti | VEN26-01.05.07.a | m² | 16,2 | 27,10 / 27,10 | 439,02 | 439,02 |
| Serramenti | VEN26-01.25.25.c / VEN26-01.25.25.g | m² | 16,2 | 485,13 / 590,53 | 7.859,11 | 9.566,59 |
| **Serramenti — totale** | | | | | **8.298,13** | **10.005,61** |

- Lavori: 16.608,91 – 21.605,93
- Costi accessori e imprevisti 10%: 1.660,89 – 2.160,59
- Imponibile: 18.269,80 – 23.766,52
- IVA 10%: 1.826,98 – 2.376,65
- **Costo lavori IVA compresa: minimo 20.096,78, massimo 26.143,17**

### 3. Detrazione (solo scenario «resti proprietario»)

- Aliquota 2026, abitazione principale: 50%
- Su costo minimo 20.096,78: base 20.096,78 × 0,5 = **10.048,39** (10 rate da 1.004,84)
- Su costo massimo 26.143,17: base 26.143,17 × 0,5 = **13.071,59** (10 rate da 1.307,16)

### 4. Plusvalenza

- Non calcolata: abitazione principale (esente) → imposta 0 in entrambe le vendite.

### 5. Guadagno netto dei lavori

| Se resti proprietario | Calcolo | Esito |
|---|---|---|
| Costo netto | min 20.096,78 − 10.048,39 = 10.048,39; max 26.143,17 − 13.071,59 = 13.071,58 | |
| Guadagno minimo | 13.500,00 − 13.071,58 | **428,42** |
| Guadagno massimo | 25.500,00 − 10.048,39 | **15.451,61** |

Se vendi: (prezzo dopo − imposta dopo − costo lavori) − (prezzo oggi − imposta oggi), sulle quattro combinazioni.

| Prezzi | Costo | Netto vendita com’è | di cui imposta plusvalenza com’è | Netto vendita dopo (già senza costo lavori) | di cui imposta plusvalenza dopo | Guadagno |
|---|---|---|---|---|---|---|
| min | min | 130.000,00 − 0,00 = 130.000,00 | 0,00 | 143.500,00 − 0,00 − 20.096,78 = 123.403,22 | 0,00 | -6.596,78 |
| min | max | 130.000,00 − 0,00 = 130.000,00 | 0,00 | 143.500,00 − 0,00 − 26.143,17 = 117.356,83 | 0,00 | -12.643,17 |
| max | min | 155.000,00 − 0,00 = 155.000,00 | 0,00 | 180.500,00 − 0,00 − 20.096,78 = 160.403,22 | 0,00 | 5.403,22 |
| max | max | 155.000,00 − 0,00 = 155.000,00 | 0,00 | 180.500,00 − 0,00 − 26.143,17 = 154.356,83 | 0,00 | -643,17 |

**Guadagno se vendi dopo i lavori: minimo -12.643,17, massimo 5.403,22.**

## Caso b: B4, 80 m², da ristrutturare (Scadente OMI diretto), lavori completi (ristrutturazione integrale → ottimo), facciata 96 m², abitazione principale, 2026

### 1. Prezzi

- Copertura: bagno 15 + cucina 15 + impianti 15 + termici 15 + serramenti 15 + pavimenti 10 + tinteggiatura 5 + cappotto 10 = **100**; cambio di stato: **integrale → ottimo** (soglia ≥ 80; «ottimo» solo con impianti, termici, bagno, cucina, serramenti)
- Oggi, OMI scadente: 740,00–890,00 €/m²; stato superiore normale: 1.500,00–2.050,00 €/m²
- €/m² dopo i lavori = forchetta normale: 2.700,00 – 3.700,00
- Prezzo oggi: 740,00–890,00 × 80 = **59.200,00 – 71.200,00**
- Prezzo dopo i lavori: 2.700,00–3.700,00 × 80 = **216.000,00 – 296.000,00**
- Aumento di valore: 216.000,00 − 59.200,00 = 156.800,00; 296.000,00 − 71.200,00 = 224.800,00 → **minimo 156.800,00, massimo 224.800,00**

### 2. Costo lavori (bagni: 1; finestre: ceil(80/12) = 7; facciata: 96 m²)

| Lavoro | Codice min / max | u.m. | Quantità | Prezzo min / max | Importo min | Importo max |
|---|---|---|---|---|---|---|
| Bagno | VEN26-01.05.26.a | cad | 4 | 26,88 / 26,88 | 107,52 | 107,52 |
| Bagno | VEN26-01.05.15.00 | m² | 20 | 8,93 / 8,93 | 178,60 | 178,60 |
| Bagno | VEN26-01.05.21.c | m² | 5 | 26,43 / 26,43 | 132,15 | 132,15 |
| Bagno | VEN26-01.13.07.00 | m² | 5 | 26,15 / 26,15 | 130,75 | 130,75 |
| Bagno | VEN26-01.14.04.a / VEN26-01.14.04.b | m² | 25 | 50,64 / 96,44 | 1.266,00 | 2.411,00 |
| Bagno | VEN26-11.03.36.01 / VEN26-11.03.36.02 | cad | 1 | 271,85 / 291,11 | 271,85 | 291,11 |
| Bagno | VEN26-11.03.10.01 / VEN26-11.03.10.02 | cad | 1 | 321,56 / 438,32 | 321,56 | 438,32 |
| Bagno | VEN26-11.03.16.04 / VEN26-11.03.16.05 | cad | 1 | 252,63 / 366,93 | 252,63 | 366,93 |
| Bagno | VEN26-11.03.30.01 / VEN26-11.03.30.02 | cad | 1 | 177,28 / 297,93 | 177,28 | 297,93 |
| Bagno | VEN26-11.03.02.01 | cad | 1 | 225,35 / 225,35 | 225,35 | 225,35 |
| Bagno | VEN26-11.02.11.01 | cad | 1 | 168,41 / 168,41 | 168,41 | 168,41 |
| Bagno | VEN26-11.02.11.02 | cad | 1 | 168,41 / 168,41 | 168,41 | 168,41 |
| Bagno | VEN26-11.02.38.01 | cad | 1 | 328,20 / 328,20 | 328,20 | 328,20 |
| Bagno | VEN26-11.02.03.01 | cad | 1 | 124,92 / 124,92 | 124,92 | 124,92 |
| Bagno | VEN26-11.02.01.01 | cad | 4 | 54,50 / 54,50 | 218,00 | 218,00 |
| Bagno | VEN26-11.03.33.02 / VEN26-11.03.33.07 | m | 8 | 10,47 / 26,57 | 83,76 | 212,56 |
| **Bagno — totale** | | | | | **4.155,39** | **5.800,16** |
| Cucina (opere e impianti, senza arredo) | VEN26-01.05.15.00 | m² | 6 | 8,93 / 8,93 | 53,58 | 53,58 |
| Cucina (opere e impianti, senza arredo) | VEN26-01.14.04.a / VEN26-01.14.04.b | m² | 6 | 50,64 / 96,44 | 303,84 | 578,64 |
| Cucina (opere e impianti, senza arredo) | VEN26-11.02.01.01 | cad | 1 | 54,50 / 54,50 | 54,50 | 54,50 |
| Cucina (opere e impianti, senza arredo) | VEN26-11.03.33.02 / VEN26-11.03.33.04 | m | 3 | 10,47 / 13,89 | 31,41 | 41,67 |
| Cucina (opere e impianti, senza arredo) | VEN26-10.01.44.10 / VEN26-10.01.44.18 | cad | 6 | 93,53 / 129,37 | 561,18 | 776,22 |
| **Cucina (opere e impianti, senza arredo) — totale** | | | | | **1.004,51** | **1.504,61** |
| Impianto elettrico | VEN26-10.01.44.10 / VEN26-10.01.44.03 | cad | 40 | 93,53 / 126,22 | 3.741,20 | 5.048,80 |
| Impianto elettrico | VEN26-10.01.56.02 / VEN26-10.01.56.04 | cad | 1 | 114,08 / 167,64 | 114,08 | 167,64 |
| Impianto elettrico | VEN26-10.01.13.02 / VEN26-10.01.13.03 | cad | 2 | 99,54 / 151,18 | 199,08 | 302,36 |
| **Impianto elettrico — totale** | | | | | **4.054,36** | **5.518,80** |
| Impianto termico | VEN26-12.02.84a.01 / VEN26-12.02.84a.02 | cad | 1 | 5.663,32 / 6.091,23 | 5.663,32 | 6.091,23 |
| Impianto termico | VEN26-12.02.48.02 | kW | 8 | 173,15 / 173,15 | 1.385,20 | 1.385,20 |
| Impianto termico | VEN26-12.02.75.02 | cad | 8 | 60,95 / 60,95 | 487,60 | 487,60 |
| **Impianto termico — totale** | | | | | **7.536,12** | **7.964,03** |
| Serramenti | VEN26-01.05.07.a | m² | 12,6 | 27,10 / 27,10 | 341,46 | 341,46 |
| Serramenti | VEN26-01.25.25.c / VEN26-01.25.25.g | m² | 12,6 | 485,13 / 590,53 | 6.112,64 | 7.440,68 |
| **Serramenti — totale** | | | | | **6.454,10** | **7.782,14** |
| Pavimenti | VEN26-01.05.21.c | m² | 68 | 26,43 / 26,43 | 1.797,24 | 1.797,24 |
| Pavimenti | VEN26-01.13.07.00 | m² | 68 | 26,15 / 26,15 | 1.778,20 | 1.778,20 |
| Pavimenti | VEN26-01.14.04.a / VEN26-01.14.04.b | m² | 68 | 50,64 / 96,44 | 3.443,52 | 6.557,92 |
| **Pavimenti — totale** | | | | | **7.018,96** | **10.133,36** |
| Tinteggiatura completa | VEN26-01.28.05.a / VEN26-01.28.06.00 | m² | 208 | 21,53 / 36,28 | 4.478,24 | 7.546,24 |
| **Tinteggiatura completa — totale** | | | | | **4.478,24** | **7.546,24** |
| Cappotto / facciata | VEN26-01CAM.04.03.a / VEN26-01CAM.04.03.g | m² | 96 | 81,52 / 129,89 | 7.825,92 | 12.469,44 |
| Cappotto / facciata | VEN26-21.01.85.a | m² | 96 | 17,41 / 17,41 | 1.671,36 | 1.671,36 |
| **Cappotto / facciata — totale** | | | | | **9.497,28** | **14.140,80** |

- Lavori: 44.198,96 – 60.390,14
- Costi accessori e imprevisti 10%: 4.419,90 – 6.039,01
- Imponibile: 48.618,86 – 66.429,15
- IVA 10%: 4.861,89 – 6.642,92
- **Costo lavori IVA compresa: minimo 53.480,75, massimo 73.072,07**

### 3. Detrazione (solo scenario «resti proprietario»)

- Aliquota 2026, abitazione principale: 50%
- Su costo minimo 53.480,75: base 53.480,75 × 0,5 = **26.740,38** (10 rate da 2.674,04)
- Su costo massimo 73.072,07: base 73.072,07 × 0,5 = **36.536,04** (10 rate da 3.653,60)

### 4. Plusvalenza

- Non calcolata: abitazione principale (esente) → imposta 0 in entrambe le vendite.

### 5. Guadagno netto dei lavori

| Se resti proprietario | Calcolo | Esito |
|---|---|---|
| Costo netto | min 53.480,75 − 26.740,38 = 26.740,37; max 73.072,07 − 36.536,04 = 36.536,03 | |
| Guadagno minimo | 156.800,00 − 36.536,03 | **120.263,97** |
| Guadagno massimo | 224.800,00 − 26.740,37 | **198.059,63** |

Se vendi: (prezzo dopo − imposta dopo − costo lavori) − (prezzo oggi − imposta oggi), sulle quattro combinazioni.

| Prezzi | Costo | Netto vendita com’è | di cui imposta plusvalenza com’è | Netto vendita dopo (già senza costo lavori) | di cui imposta plusvalenza dopo | Guadagno |
|---|---|---|---|---|---|---|
| min | min | 59.200,00 − 0,00 = 59.200,00 | 0,00 | 216.000,00 − 0,00 − 53.480,75 = 162.519,25 | 0,00 | 103.319,25 |
| min | max | 59.200,00 − 0,00 = 59.200,00 | 0,00 | 216.000,00 − 0,00 − 73.072,07 = 142.927,93 | 0,00 | 83.727,93 |
| max | min | 71.200,00 − 0,00 = 71.200,00 | 0,00 | 296.000,00 − 0,00 − 53.480,75 = 242.519,25 | 0,00 | 171.319,25 |
| max | max | 71.200,00 − 0,00 = 71.200,00 | 0,00 | 296.000,00 − 0,00 − 73.072,07 = 222.927,93 | 0,00 | 151.727,93 |

**Guadagno se vendi dopo i lavori: minimo 83.727,93, massimo 171.319,25.**

## Caso b-bis: B4, 190 m², da ristrutturare, lavori completi, facciata 228 m², abitazione principale, 2026 (spesa sopra il tetto)

### 1. Prezzi

- Copertura: bagno 15 + cucina 15 + impianti 15 + termici 15 + serramenti 15 + pavimenti 10 + tinteggiatura 5 + cappotto 10 = **100**; cambio di stato: **integrale → ottimo** (soglia ≥ 80; «ottimo» solo con impianti, termici, bagno, cucina, serramenti)
- Oggi, OMI scadente: 740,00–890,00 €/m²; stato superiore normale: 1.500,00–2.050,00 €/m²
- €/m² dopo i lavori = forchetta normale: 2.700,00 – 3.700,00
- Prezzo oggi: 740,00–890,00 × 190 = **140.600,00 – 169.100,00**
- Prezzo dopo i lavori: 2.700,00–3.700,00 × 190 = **513.000,00 – 703.000,00**
- Aumento di valore: 513.000,00 − 140.600,00 = 372.400,00; 703.000,00 − 169.100,00 = 533.900,00 → **minimo 372.400,00, massimo 533.900,00**

### 2. Costo lavori (bagni: 2; finestre: ceil(190/12) = 16; facciata: 228 m²)

| Lavoro | Codice min / max | u.m. | Quantità | Prezzo min / max | Importo min | Importo max |
|---|---|---|---|---|---|---|
| Bagno | VEN26-01.05.26.a | cad | 8 | 26,88 / 26,88 | 215,04 | 215,04 |
| Bagno | VEN26-01.05.15.00 | m² | 40 | 8,93 / 8,93 | 357,20 | 357,20 |
| Bagno | VEN26-01.05.21.c | m² | 10 | 26,43 / 26,43 | 264,30 | 264,30 |
| Bagno | VEN26-01.13.07.00 | m² | 10 | 26,15 / 26,15 | 261,50 | 261,50 |
| Bagno | VEN26-01.14.04.a / VEN26-01.14.04.b | m² | 50 | 50,64 / 96,44 | 2.532,00 | 4.822,00 |
| Bagno | VEN26-11.03.36.01 / VEN26-11.03.36.02 | cad | 2 | 271,85 / 291,11 | 543,70 | 582,22 |
| Bagno | VEN26-11.03.10.01 / VEN26-11.03.10.02 | cad | 2 | 321,56 / 438,32 | 643,12 | 876,64 |
| Bagno | VEN26-11.03.16.04 / VEN26-11.03.16.05 | cad | 2 | 252,63 / 366,93 | 505,26 | 733,86 |
| Bagno | VEN26-11.03.30.01 / VEN26-11.03.30.02 | cad | 2 | 177,28 / 297,93 | 354,56 | 595,86 |
| Bagno | VEN26-11.03.02.01 | cad | 2 | 225,35 / 225,35 | 450,70 | 450,70 |
| Bagno | VEN26-11.02.11.01 | cad | 2 | 168,41 / 168,41 | 336,82 | 336,82 |
| Bagno | VEN26-11.02.11.02 | cad | 2 | 168,41 / 168,41 | 336,82 | 336,82 |
| Bagno | VEN26-11.02.38.01 | cad | 2 | 328,20 / 328,20 | 656,40 | 656,40 |
| Bagno | VEN26-11.02.03.01 | cad | 2 | 124,92 / 124,92 | 249,84 | 249,84 |
| Bagno | VEN26-11.02.01.01 | cad | 8 | 54,50 / 54,50 | 436,00 | 436,00 |
| Bagno | VEN26-11.03.33.02 / VEN26-11.03.33.07 | m | 16 | 10,47 / 26,57 | 167,52 | 425,12 |
| **Bagno — totale** | | | | | **8.310,78** | **11.600,32** |
| Cucina (opere e impianti, senza arredo) | VEN26-01.05.15.00 | m² | 6 | 8,93 / 8,93 | 53,58 | 53,58 |
| Cucina (opere e impianti, senza arredo) | VEN26-01.14.04.a / VEN26-01.14.04.b | m² | 6 | 50,64 / 96,44 | 303,84 | 578,64 |
| Cucina (opere e impianti, senza arredo) | VEN26-11.02.01.01 | cad | 1 | 54,50 / 54,50 | 54,50 | 54,50 |
| Cucina (opere e impianti, senza arredo) | VEN26-11.03.33.02 / VEN26-11.03.33.04 | m | 3 | 10,47 / 13,89 | 31,41 | 41,67 |
| Cucina (opere e impianti, senza arredo) | VEN26-10.01.44.10 / VEN26-10.01.44.18 | cad | 6 | 93,53 / 129,37 | 561,18 | 776,22 |
| **Cucina (opere e impianti, senza arredo) — totale** | | | | | **1.004,51** | **1.504,61** |
| Impianto elettrico | VEN26-10.01.44.10 / VEN26-10.01.44.03 | cad | 95 | 93,53 / 126,22 | 8.885,35 | 11.990,90 |
| Impianto elettrico | VEN26-10.01.56.02 / VEN26-10.01.56.04 | cad | 1 | 114,08 / 167,64 | 114,08 | 167,64 |
| Impianto elettrico | VEN26-10.01.13.02 / VEN26-10.01.13.03 | cad | 2 | 99,54 / 151,18 | 199,08 | 302,36 |
| **Impianto elettrico — totale** | | | | | **9.198,51** | **12.460,90** |
| Impianto termico | VEN26-12.02.84a.01 / VEN26-12.02.84a.02 | cad | 1 | 5.663,32 / 6.091,23 | 5.663,32 | 6.091,23 |
| Impianto termico | VEN26-12.02.48.02 | kW | 19 | 173,15 / 173,15 | 3.289,85 | 3.289,85 |
| Impianto termico | VEN26-12.02.75.02 | cad | 19 | 60,95 / 60,95 | 1.158,05 | 1.158,05 |
| **Impianto termico — totale** | | | | | **10.111,22** | **10.539,13** |
| Serramenti | VEN26-01.05.07.a | m² | 28,8 | 27,10 / 27,10 | 780,48 | 780,48 |
| Serramenti | VEN26-01.25.25.c / VEN26-01.25.25.g | m² | 28,8 | 485,13 / 590,53 | 13.971,74 | 17.007,26 |
| **Serramenti — totale** | | | | | **14.752,22** | **17.787,74** |
| Pavimenti | VEN26-01.05.21.c | m² | 161,5 | 26,43 / 26,43 | 4.268,45 | 4.268,45 |
| Pavimenti | VEN26-01.13.07.00 | m² | 161,5 | 26,15 / 26,15 | 4.223,23 | 4.223,23 |
| Pavimenti | VEN26-01.14.04.a / VEN26-01.14.04.b | m² | 161,5 | 50,64 / 96,44 | 8.178,36 | 15.575,06 |
| **Pavimenti — totale** | | | | | **16.670,04** | **24.066,74** |
| Tinteggiatura completa | VEN26-01.28.05.a / VEN26-01.28.06.00 | m² | 494 | 21,53 / 36,28 | 10.635,82 | 17.922,32 |
| **Tinteggiatura completa — totale** | | | | | **10.635,82** | **17.922,32** |
| Cappotto / facciata | VEN26-01CAM.04.03.a / VEN26-01CAM.04.03.g | m² | 228 | 81,52 / 129,89 | 18.586,56 | 29.614,92 |
| Cappotto / facciata | VEN26-21.01.85.a | m² | 228 | 17,41 / 17,41 | 3.969,48 | 3.969,48 |
| **Cappotto / facciata — totale** | | | | | **22.556,04** | **33.584,40** |

- Lavori: 93.239,14 – 129.466,16
- Costi accessori e imprevisti 10%: 9.323,91 – 12.946,62
- Imponibile: 102.563,05 – 142.412,78
- IVA 10%: 10.256,31 – 14.241,28
- **Costo lavori IVA compresa: minimo 112.819,36, massimo 156.654,06**

### 3. Detrazione (solo scenario «resti proprietario»)

- Aliquota 2026, abitazione principale: 50%
- Su costo minimo 112.819,36: base 96.000,00 — **tetto superato** × 0,5 = **48.000,00** (10 rate da 4.800,00)
- Su costo massimo 156.654,06: base 96.000,00 — **tetto superato** × 0,5 = **48.000,00** (10 rate da 4.800,00)

### 4. Plusvalenza

- Non calcolata: abitazione principale (esente) → imposta 0 in entrambe le vendite.

### 5. Guadagno netto dei lavori

| Se resti proprietario | Calcolo | Esito |
|---|---|---|
| Costo netto | min 112.819,36 − 48.000,00 = 64.819,36; max 156.654,06 − 48.000,00 = 108.654,06 | |
| Guadagno minimo | 372.400,00 − 108.654,06 | **263.745,94** |
| Guadagno massimo | 533.900,00 − 64.819,36 | **469.080,64** |

Se vendi: (prezzo dopo − imposta dopo − costo lavori) − (prezzo oggi − imposta oggi), sulle quattro combinazioni.

| Prezzi | Costo | Netto vendita com’è | di cui imposta plusvalenza com’è | Netto vendita dopo (già senza costo lavori) | di cui imposta plusvalenza dopo | Guadagno |
|---|---|---|---|---|---|---|
| min | min | 140.600,00 − 0,00 = 140.600,00 | 0,00 | 513.000,00 − 0,00 − 112.819,36 = 400.180,64 | 0,00 | 259.580,64 |
| min | max | 140.600,00 − 0,00 = 140.600,00 | 0,00 | 513.000,00 − 0,00 − 156.654,06 = 356.345,94 | 0,00 | 215.745,94 |
| max | min | 169.100,00 − 0,00 = 169.100,00 | 0,00 | 703.000,00 − 0,00 − 112.819,36 = 590.180,64 | 0,00 | 421.080,64 |
| max | max | 169.100,00 − 0,00 = 169.100,00 | 0,00 | 703.000,00 − 0,00 − 156.654,06 = 546.345,94 | 0,00 | 377.245,94 |

**Guadagno se vendi dopo i lavori: minimo 215.745,94, massimo 421.080,64.**

## Caso c: D1, 80 m², da aggiornare, lavori pesanti senza bagno né cucina (impianti, termico, serramenti, pavimenti, cappotto: copertura 65), facciata 96 m², non abitazione principale, 2027, comprata da più di 5 anni

### 1. Prezzi

- Copertura: impianti 15 + termici 15 + serramenti 15 + pavimenti 10 + cappotto 10 = **65**; cambio di stato: **no, interpolazione** (soglia ≥ 80; «ottimo» solo con impianti, termici, bagno, cucina, serramenti)
- Oggi, OMI normale: 1.050,00–1.400,00 €/m²; stato superiore ottimo: 1.600,00–1.800,00 €/m²
- €/m² dopo i lavori: min 1.050,00 + 0,65 × (1.600,00 − 1.050,00) = 1.407,50; max 1.400,00 + 0,65 × (1.800,00 − 1.400,00) = 1.660,00
- Prezzo oggi: 1.050,00–1.400,00 × 80 = **84.000,00 – 112.000,00**
- Prezzo dopo i lavori: 1.407,50–1.660,00 × 80 = **112.600,00 – 132.800,00**
- Aumento di valore: 112.600,00 − 84.000,00 = 28.600,00; 132.800,00 − 112.000,00 = 20.800,00 → **minimo 20.800,00, massimo 28.600,00**

### 2. Costo lavori (bagni: 1; finestre: ceil(80/12) = 7; facciata: 96 m²)

| Lavoro | Codice min / max | u.m. | Quantità | Prezzo min / max | Importo min | Importo max |
|---|---|---|---|---|---|---|
| Impianto elettrico | VEN26-10.01.44.10 / VEN26-10.01.44.03 | cad | 40 | 93,53 / 126,22 | 3.741,20 | 5.048,80 |
| Impianto elettrico | VEN26-10.01.56.02 / VEN26-10.01.56.04 | cad | 1 | 114,08 / 167,64 | 114,08 | 167,64 |
| Impianto elettrico | VEN26-10.01.13.02 / VEN26-10.01.13.03 | cad | 2 | 99,54 / 151,18 | 199,08 | 302,36 |
| **Impianto elettrico — totale** | | | | | **4.054,36** | **5.518,80** |
| Impianto termico | VEN26-12.02.84a.01 / VEN26-12.02.84a.02 | cad | 1 | 5.663,32 / 6.091,23 | 5.663,32 | 6.091,23 |
| Impianto termico | VEN26-12.02.48.02 | kW | 8 | 173,15 / 173,15 | 1.385,20 | 1.385,20 |
| Impianto termico | VEN26-12.02.75.02 | cad | 8 | 60,95 / 60,95 | 487,60 | 487,60 |
| **Impianto termico — totale** | | | | | **7.536,12** | **7.964,03** |
| Serramenti | VEN26-01.05.07.a | m² | 12,6 | 27,10 / 27,10 | 341,46 | 341,46 |
| Serramenti | VEN26-01.25.25.c / VEN26-01.25.25.g | m² | 12,6 | 485,13 / 590,53 | 6.112,64 | 7.440,68 |
| **Serramenti — totale** | | | | | **6.454,10** | **7.782,14** |
| Pavimenti | VEN26-01.05.21.c | m² | 68 | 26,43 / 26,43 | 1.797,24 | 1.797,24 |
| Pavimenti | VEN26-01.13.07.00 | m² | 68 | 26,15 / 26,15 | 1.778,20 | 1.778,20 |
| Pavimenti | VEN26-01.14.04.a / VEN26-01.14.04.b | m² | 68 | 50,64 / 96,44 | 3.443,52 | 6.557,92 |
| **Pavimenti — totale** | | | | | **7.018,96** | **10.133,36** |
| Cappotto / facciata | VEN26-01CAM.04.03.a / VEN26-01CAM.04.03.g | m² | 96 | 81,52 / 129,89 | 7.825,92 | 12.469,44 |
| Cappotto / facciata | VEN26-21.01.85.a | m² | 96 | 17,41 / 17,41 | 1.671,36 | 1.671,36 |
| **Cappotto / facciata — totale** | | | | | **9.497,28** | **14.140,80** |

- Lavori: 34.560,82 – 45.539,13
- Costi accessori e imprevisti 10%: 3.456,08 – 4.553,91
- Imponibile: 38.016,90 – 50.093,04
- IVA 10%: 3.801,69 – 5.009,30
- **Costo lavori IVA compresa: minimo 41.818,59, massimo 55.102,34**

### 3. Detrazione (solo scenario «resti proprietario»)

- Aliquota 2027, altro immobile: 30% (Salvo la proroga in approvazione, oggi non ancora legge.)
- Su costo minimo 41.818,59: base 41.818,59 × 0,3 = **12.545,58** (10 rate da 1.254,56)
- Su costo massimo 55.102,34: base 55.102,34 × 0,3 = **16.530,70** (10 rate da 1.653,07)

### 4. Plusvalenza

- Non calcolata: comprata da più di 5 anni → imposta 0 in entrambe le vendite.

### 5. Guadagno netto dei lavori

| Se resti proprietario | Calcolo | Esito |
|---|---|---|
| Costo netto | min 41.818,59 − 12.545,58 = 29.273,01; max 55.102,34 − 16.530,70 = 38.571,64 | |
| Guadagno minimo | 20.800,00 − 38.571,64 | **-17.771,64** |
| Guadagno massimo | 28.600,00 − 29.273,01 | **-673,01** |

Se vendi: (prezzo dopo − imposta dopo − costo lavori) − (prezzo oggi − imposta oggi), sulle quattro combinazioni.

| Prezzi | Costo | Netto vendita com’è | di cui imposta plusvalenza com’è | Netto vendita dopo (già senza costo lavori) | di cui imposta plusvalenza dopo | Guadagno |
|---|---|---|---|---|---|---|
| min | min | 84.000,00 − 0,00 = 84.000,00 | 0,00 | 112.600,00 − 0,00 − 41.818,59 = 70.781,41 | 0,00 | -13.218,59 |
| min | max | 84.000,00 − 0,00 = 84.000,00 | 0,00 | 112.600,00 − 0,00 − 55.102,34 = 57.497,66 | 0,00 | -26.502,34 |
| max | min | 112.000,00 − 0,00 = 112.000,00 | 0,00 | 132.800,00 − 0,00 − 41.818,59 = 90.981,41 | 0,00 | -21.018,59 |
| max | max | 112.000,00 − 0,00 = 112.000,00 | 0,00 | 132.800,00 − 0,00 − 55.102,34 = 77.697,66 | 0,00 | -34.302,34 |

**Guadagno se vendi dopo i lavori: minimo -34.302,34, massimo -13.218,59.**

## Caso d: C1, 100 m², da aggiornare, solo bagno (copertura 15), abitazione principale, 2026

### 1. Prezzi

- Copertura: bagno 15 = **15**; cambio di stato: **no, interpolazione** (soglia ≥ 80; «ottimo» solo con impianti, termici, bagno, cucina, serramenti)
- Oggi, OMI normale: 1.300,00–1.550,00 €/m²; stato superiore ottimo: 1.750,00–2.400,00 €/m²
- €/m² dopo i lavori: min 1.300,00 + 0,15 × (1.750,00 − 1.300,00) = 1.367,50; max 1.550,00 + 0,15 × (2.400,00 − 1.550,00) = 1.677,50
- Prezzo oggi: 1.300,00–1.550,00 × 100 = **130.000,00 – 155.000,00**
- Prezzo dopo i lavori: 1.367,50–1.677,50 × 100 = **136.750,00 – 167.750,00**
- Aumento di valore: 136.750,00 − 130.000,00 = 6.750,00; 167.750,00 − 155.000,00 = 12.750,00 → **minimo 6.750,00, massimo 12.750,00**

### 2. Costo lavori (bagni: 2; finestre: ceil(100/12) = 9)

| Lavoro | Codice min / max | u.m. | Quantità | Prezzo min / max | Importo min | Importo max |
|---|---|---|---|---|---|---|
| Bagno | VEN26-01.05.26.a | cad | 8 | 26,88 / 26,88 | 215,04 | 215,04 |
| Bagno | VEN26-01.05.15.00 | m² | 40 | 8,93 / 8,93 | 357,20 | 357,20 |
| Bagno | VEN26-01.05.21.c | m² | 10 | 26,43 / 26,43 | 264,30 | 264,30 |
| Bagno | VEN26-01.13.07.00 | m² | 10 | 26,15 / 26,15 | 261,50 | 261,50 |
| Bagno | VEN26-01.14.04.a / VEN26-01.14.04.b | m² | 50 | 50,64 / 96,44 | 2.532,00 | 4.822,00 |
| Bagno | VEN26-11.03.36.01 / VEN26-11.03.36.02 | cad | 2 | 271,85 / 291,11 | 543,70 | 582,22 |
| Bagno | VEN26-11.03.10.01 / VEN26-11.03.10.02 | cad | 2 | 321,56 / 438,32 | 643,12 | 876,64 |
| Bagno | VEN26-11.03.16.04 / VEN26-11.03.16.05 | cad | 2 | 252,63 / 366,93 | 505,26 | 733,86 |
| Bagno | VEN26-11.03.30.01 / VEN26-11.03.30.02 | cad | 2 | 177,28 / 297,93 | 354,56 | 595,86 |
| Bagno | VEN26-11.03.02.01 | cad | 2 | 225,35 / 225,35 | 450,70 | 450,70 |
| Bagno | VEN26-11.02.11.01 | cad | 2 | 168,41 / 168,41 | 336,82 | 336,82 |
| Bagno | VEN26-11.02.11.02 | cad | 2 | 168,41 / 168,41 | 336,82 | 336,82 |
| Bagno | VEN26-11.02.38.01 | cad | 2 | 328,20 / 328,20 | 656,40 | 656,40 |
| Bagno | VEN26-11.02.03.01 | cad | 2 | 124,92 / 124,92 | 249,84 | 249,84 |
| Bagno | VEN26-11.02.01.01 | cad | 8 | 54,50 / 54,50 | 436,00 | 436,00 |
| Bagno | VEN26-11.03.33.02 / VEN26-11.03.33.07 | m | 16 | 10,47 / 26,57 | 167,52 | 425,12 |
| **Bagno — totale** | | | | | **8.310,78** | **11.600,32** |

- Lavori: 8.310,78 – 11.600,32
- Costi accessori e imprevisti 10%: 831,08 – 1.160,03
- Imponibile: 9.141,86 – 12.760,35
- IVA 10%: 914,19 – 1.276,04
- **Costo lavori IVA compresa: minimo 10.056,05, massimo 14.036,39**

### 3. Detrazione (solo scenario «resti proprietario»)

- Aliquota 2026, abitazione principale: 50%
- Su costo minimo 10.056,05: base 10.056,05 × 0,5 = **5.028,03** (10 rate da 502,80)
- Su costo massimo 14.036,39: base 14.036,39 × 0,5 = **7.018,20** (10 rate da 701,82)

### 4. Plusvalenza

- Non calcolata: abitazione principale (esente) → imposta 0 in entrambe le vendite.

### 5. Guadagno netto dei lavori

| Se resti proprietario | Calcolo | Esito |
|---|---|---|
| Costo netto | min 10.056,05 − 5.028,03 = 5.028,02; max 14.036,39 − 7.018,20 = 7.018,19 | |
| Guadagno minimo | 6.750,00 − 7.018,19 | **-268,19** |
| Guadagno massimo | 12.750,00 − 5.028,02 | **7.721,98** |

Se vendi: (prezzo dopo − imposta dopo − costo lavori) − (prezzo oggi − imposta oggi), sulle quattro combinazioni.

| Prezzi | Costo | Netto vendita com’è | di cui imposta plusvalenza com’è | Netto vendita dopo (già senza costo lavori) | di cui imposta plusvalenza dopo | Guadagno |
|---|---|---|---|---|---|---|
| min | min | 130.000,00 − 0,00 = 130.000,00 | 0,00 | 136.750,00 − 0,00 − 10.056,05 = 126.693,95 | 0,00 | -3.306,05 |
| min | max | 130.000,00 − 0,00 = 130.000,00 | 0,00 | 136.750,00 − 0,00 − 14.036,39 = 122.713,61 | 0,00 | -7.286,39 |
| max | min | 155.000,00 − 0,00 = 155.000,00 | 0,00 | 167.750,00 − 0,00 − 10.056,05 = 157.693,95 | 0,00 | 2.693,95 |
| max | max | 155.000,00 − 0,00 = 155.000,00 | 0,00 | 167.750,00 − 0,00 − 14.036,39 = 153.713,61 | 0,00 | -1.286,39 |

**Guadagno se vendi dopo i lavori: minimo -7.286,39, massimo 2.693,95.**

## Caso e: C1, 100 m², da aggiornare, bagno + serramenti, comprata 3 anni fa a 180.000 €, non abitazione principale, 2026

### 1. Prezzi

- Copertura: bagno 15 + serramenti 15 = **30**; cambio di stato: **no, interpolazione** (soglia ≥ 80; «ottimo» solo con impianti, termici, bagno, cucina, serramenti)
- Oggi, OMI normale: 1.300,00–1.550,00 €/m²; stato superiore ottimo: 1.750,00–2.400,00 €/m²
- €/m² dopo i lavori: min 1.300,00 + 0,3 × (1.750,00 − 1.300,00) = 1.435,00; max 1.550,00 + 0,3 × (2.400,00 − 1.550,00) = 1.805,00
- Prezzo oggi: 1.300,00–1.550,00 × 100 = **130.000,00 – 155.000,00**
- Prezzo dopo i lavori: 1.435,00–1.805,00 × 100 = **143.500,00 – 180.500,00**
- Aumento di valore: 143.500,00 − 130.000,00 = 13.500,00; 180.500,00 − 155.000,00 = 25.500,00 → **minimo 13.500,00, massimo 25.500,00**

### 2. Costo lavori (bagni: 2; finestre: ceil(100/12) = 9)

| Lavoro | Codice min / max | u.m. | Quantità | Prezzo min / max | Importo min | Importo max |
|---|---|---|---|---|---|---|
| Bagno | VEN26-01.05.26.a | cad | 8 | 26,88 / 26,88 | 215,04 | 215,04 |
| Bagno | VEN26-01.05.15.00 | m² | 40 | 8,93 / 8,93 | 357,20 | 357,20 |
| Bagno | VEN26-01.05.21.c | m² | 10 | 26,43 / 26,43 | 264,30 | 264,30 |
| Bagno | VEN26-01.13.07.00 | m² | 10 | 26,15 / 26,15 | 261,50 | 261,50 |
| Bagno | VEN26-01.14.04.a / VEN26-01.14.04.b | m² | 50 | 50,64 / 96,44 | 2.532,00 | 4.822,00 |
| Bagno | VEN26-11.03.36.01 / VEN26-11.03.36.02 | cad | 2 | 271,85 / 291,11 | 543,70 | 582,22 |
| Bagno | VEN26-11.03.10.01 / VEN26-11.03.10.02 | cad | 2 | 321,56 / 438,32 | 643,12 | 876,64 |
| Bagno | VEN26-11.03.16.04 / VEN26-11.03.16.05 | cad | 2 | 252,63 / 366,93 | 505,26 | 733,86 |
| Bagno | VEN26-11.03.30.01 / VEN26-11.03.30.02 | cad | 2 | 177,28 / 297,93 | 354,56 | 595,86 |
| Bagno | VEN26-11.03.02.01 | cad | 2 | 225,35 / 225,35 | 450,70 | 450,70 |
| Bagno | VEN26-11.02.11.01 | cad | 2 | 168,41 / 168,41 | 336,82 | 336,82 |
| Bagno | VEN26-11.02.11.02 | cad | 2 | 168,41 / 168,41 | 336,82 | 336,82 |
| Bagno | VEN26-11.02.38.01 | cad | 2 | 328,20 / 328,20 | 656,40 | 656,40 |
| Bagno | VEN26-11.02.03.01 | cad | 2 | 124,92 / 124,92 | 249,84 | 249,84 |
| Bagno | VEN26-11.02.01.01 | cad | 8 | 54,50 / 54,50 | 436,00 | 436,00 |
| Bagno | VEN26-11.03.33.02 / VEN26-11.03.33.07 | m | 16 | 10,47 / 26,57 | 167,52 | 425,12 |
| **Bagno — totale** | | | | | **8.310,78** | **11.600,32** |
| Serramenti | VEN26-01.05.07.a | m² | 16,2 | 27,10 / 27,10 | 439,02 | 439,02 |
| Serramenti | VEN26-01.25.25.c / VEN26-01.25.25.g | m² | 16,2 | 485,13 / 590,53 | 7.859,11 | 9.566,59 |
| **Serramenti — totale** | | | | | **8.298,13** | **10.005,61** |

- Lavori: 16.608,91 – 21.605,93
- Costi accessori e imprevisti 10%: 1.660,89 – 2.160,59
- Imponibile: 18.269,80 – 23.766,52
- IVA 10%: 1.826,98 – 2.376,65
- **Costo lavori IVA compresa: minimo 20.096,78, massimo 26.143,17**

### 3. Detrazione (solo scenario «resti proprietario»)

- Aliquota 2026, altro immobile: 36%
- Su costo minimo 20.096,78: base 20.096,78 × 0,36 = **7.234,84** (10 rate da 723,48)
- Su costo massimo 26.143,17: base 26.143,17 × 0,36 = **9.411,54** (10 rate da 941,15)

### 4. Plusvalenza

- Applicabile: acquisto entro 5 anni, non abitazione principale. Base = prezzo d’acquisto 180.000,00 + costi d’acquisto 0,00 = 180.000,00; imposta 26%
- Vendi com’è, prezzo min: max(0; 130.000,00 − 180.000,00) × 0,26 = **0,00**; prezzo max: max(0; 155.000,00 − 180.000,00) × 0,26 = **0,00**
- Vendi dopo, prezzo min e costo min: max(0; 143.500,00 − (180.000,00 + 20.096,78)) × 0,26 = **0,00**
- Vendi dopo, prezzo min e costo max: max(0; 143.500,00 − (180.000,00 + 26.143,17)) × 0,26 = **0,00**
- Vendi dopo, prezzo max e costo min: max(0; 180.500,00 − (180.000,00 + 20.096,78)) × 0,26 = **0,00**
- Vendi dopo, prezzo max e costo max: max(0; 180.500,00 − (180.000,00 + 26.143,17)) × 0,26 = **0,00**

### 5. Guadagno netto dei lavori

| Se resti proprietario | Calcolo | Esito |
|---|---|---|
| Costo netto | min 20.096,78 − 7.234,84 = 12.861,94; max 26.143,17 − 9.411,54 = 16.731,63 | |
| Guadagno minimo | 13.500,00 − 16.731,63 | **-3.231,63** |
| Guadagno massimo | 25.500,00 − 12.861,94 | **12.638,06** |

Se vendi: (prezzo dopo − imposta dopo − costo lavori) − (prezzo oggi − imposta oggi), sulle quattro combinazioni.

| Prezzi | Costo | Netto vendita com’è | di cui imposta plusvalenza com’è | Netto vendita dopo (già senza costo lavori) | di cui imposta plusvalenza dopo | Guadagno |
|---|---|---|---|---|---|---|
| min | min | 130.000,00 − 0,00 = 130.000,00 | 0,00 | 143.500,00 − 0,00 − 20.096,78 = 123.403,22 | 0,00 | -6.596,78 |
| min | max | 130.000,00 − 0,00 = 130.000,00 | 0,00 | 143.500,00 − 0,00 − 26.143,17 = 117.356,83 | 0,00 | -12.643,17 |
| max | min | 155.000,00 − 0,00 = 155.000,00 | 0,00 | 180.500,00 − 0,00 − 20.096,78 = 160.403,22 | 0,00 | 5.403,22 |
| max | max | 155.000,00 − 0,00 = 155.000,00 | 0,00 | 180.500,00 − 0,00 − 26.143,17 = 154.356,83 | 0,00 | -643,17 |

**Guadagno se vendi dopo i lavori: minimo -12.643,17, massimo 5.403,22.**

## Caso e-bis: Come e, ma acquisto a 120.000 € e 6.000 € di costi d’acquisto (caso aggiunto dalla CLI per avere una plusvalenza diversa da zero)

### 1. Prezzi

- Copertura: bagno 15 + serramenti 15 = **30**; cambio di stato: **no, interpolazione** (soglia ≥ 80; «ottimo» solo con impianti, termici, bagno, cucina, serramenti)
- Oggi, OMI normale: 1.300,00–1.550,00 €/m²; stato superiore ottimo: 1.750,00–2.400,00 €/m²
- €/m² dopo i lavori: min 1.300,00 + 0,3 × (1.750,00 − 1.300,00) = 1.435,00; max 1.550,00 + 0,3 × (2.400,00 − 1.550,00) = 1.805,00
- Prezzo oggi: 1.300,00–1.550,00 × 100 = **130.000,00 – 155.000,00**
- Prezzo dopo i lavori: 1.435,00–1.805,00 × 100 = **143.500,00 – 180.500,00**
- Aumento di valore: 143.500,00 − 130.000,00 = 13.500,00; 180.500,00 − 155.000,00 = 25.500,00 → **minimo 13.500,00, massimo 25.500,00**

### 2. Costo lavori (bagni: 2; finestre: ceil(100/12) = 9)

| Lavoro | Codice min / max | u.m. | Quantità | Prezzo min / max | Importo min | Importo max |
|---|---|---|---|---|---|---|
| Bagno | VEN26-01.05.26.a | cad | 8 | 26,88 / 26,88 | 215,04 | 215,04 |
| Bagno | VEN26-01.05.15.00 | m² | 40 | 8,93 / 8,93 | 357,20 | 357,20 |
| Bagno | VEN26-01.05.21.c | m² | 10 | 26,43 / 26,43 | 264,30 | 264,30 |
| Bagno | VEN26-01.13.07.00 | m² | 10 | 26,15 / 26,15 | 261,50 | 261,50 |
| Bagno | VEN26-01.14.04.a / VEN26-01.14.04.b | m² | 50 | 50,64 / 96,44 | 2.532,00 | 4.822,00 |
| Bagno | VEN26-11.03.36.01 / VEN26-11.03.36.02 | cad | 2 | 271,85 / 291,11 | 543,70 | 582,22 |
| Bagno | VEN26-11.03.10.01 / VEN26-11.03.10.02 | cad | 2 | 321,56 / 438,32 | 643,12 | 876,64 |
| Bagno | VEN26-11.03.16.04 / VEN26-11.03.16.05 | cad | 2 | 252,63 / 366,93 | 505,26 | 733,86 |
| Bagno | VEN26-11.03.30.01 / VEN26-11.03.30.02 | cad | 2 | 177,28 / 297,93 | 354,56 | 595,86 |
| Bagno | VEN26-11.03.02.01 | cad | 2 | 225,35 / 225,35 | 450,70 | 450,70 |
| Bagno | VEN26-11.02.11.01 | cad | 2 | 168,41 / 168,41 | 336,82 | 336,82 |
| Bagno | VEN26-11.02.11.02 | cad | 2 | 168,41 / 168,41 | 336,82 | 336,82 |
| Bagno | VEN26-11.02.38.01 | cad | 2 | 328,20 / 328,20 | 656,40 | 656,40 |
| Bagno | VEN26-11.02.03.01 | cad | 2 | 124,92 / 124,92 | 249,84 | 249,84 |
| Bagno | VEN26-11.02.01.01 | cad | 8 | 54,50 / 54,50 | 436,00 | 436,00 |
| Bagno | VEN26-11.03.33.02 / VEN26-11.03.33.07 | m | 16 | 10,47 / 26,57 | 167,52 | 425,12 |
| **Bagno — totale** | | | | | **8.310,78** | **11.600,32** |
| Serramenti | VEN26-01.05.07.a | m² | 16,2 | 27,10 / 27,10 | 439,02 | 439,02 |
| Serramenti | VEN26-01.25.25.c / VEN26-01.25.25.g | m² | 16,2 | 485,13 / 590,53 | 7.859,11 | 9.566,59 |
| **Serramenti — totale** | | | | | **8.298,13** | **10.005,61** |

- Lavori: 16.608,91 – 21.605,93
- Costi accessori e imprevisti 10%: 1.660,89 – 2.160,59
- Imponibile: 18.269,80 – 23.766,52
- IVA 10%: 1.826,98 – 2.376,65
- **Costo lavori IVA compresa: minimo 20.096,78, massimo 26.143,17**

### 3. Detrazione (solo scenario «resti proprietario»)

- Aliquota 2026, altro immobile: 36%
- Su costo minimo 20.096,78: base 20.096,78 × 0,36 = **7.234,84** (10 rate da 723,48)
- Su costo massimo 26.143,17: base 26.143,17 × 0,36 = **9.411,54** (10 rate da 941,15)

### 4. Plusvalenza

- Applicabile: acquisto entro 5 anni, non abitazione principale. Base = prezzo d’acquisto 120.000,00 + costi d’acquisto 6.000,00 = 126.000,00; imposta 26%
- Vendi com’è, prezzo min: max(0; 130.000,00 − 126.000,00) × 0,26 = **1.040,00**; prezzo max: max(0; 155.000,00 − 126.000,00) × 0,26 = **7.540,00**
- Vendi dopo, prezzo min e costo min: max(0; 143.500,00 − (126.000,00 + 20.096,78)) × 0,26 = **0,00**
- Vendi dopo, prezzo min e costo max: max(0; 143.500,00 − (126.000,00 + 26.143,17)) × 0,26 = **0,00**
- Vendi dopo, prezzo max e costo min: max(0; 180.500,00 − (126.000,00 + 20.096,78)) × 0,26 = **8.944,84**
- Vendi dopo, prezzo max e costo max: max(0; 180.500,00 − (126.000,00 + 26.143,17)) × 0,26 = **7.372,78**

### 5. Guadagno netto dei lavori

| Se resti proprietario | Calcolo | Esito |
|---|---|---|
| Costo netto | min 20.096,78 − 7.234,84 = 12.861,94; max 26.143,17 − 9.411,54 = 16.731,63 | |
| Guadagno minimo | 13.500,00 − 16.731,63 | **-3.231,63** |
| Guadagno massimo | 25.500,00 − 12.861,94 | **12.638,06** |

Se vendi: (prezzo dopo − imposta dopo − costo lavori) − (prezzo oggi − imposta oggi), sulle quattro combinazioni.

| Prezzi | Costo | Netto vendita com’è | di cui imposta plusvalenza com’è | Netto vendita dopo (già senza costo lavori) | di cui imposta plusvalenza dopo | Guadagno |
|---|---|---|---|---|---|---|
| min | min | 130.000,00 − 1.040,00 = 128.960,00 | 1.040,00 | 143.500,00 − 0,00 − 20.096,78 = 123.403,22 | 0,00 | -5.556,78 |
| min | max | 130.000,00 − 1.040,00 = 128.960,00 | 1.040,00 | 143.500,00 − 0,00 − 26.143,17 = 117.356,83 | 0,00 | -11.603,17 |
| max | min | 155.000,00 − 7.540,00 = 147.460,00 | 7.540,00 | 180.500,00 − 8.944,84 − 20.096,78 = 151.458,38 | 8.944,84 | 3.998,38 |
| max | max | 155.000,00 − 7.540,00 = 147.460,00 | 7.540,00 | 180.500,00 − 7.372,78 − 26.143,17 = 146.984,05 | 7.372,78 | -475,95 |

**Guadagno se vendi dopo i lavori: minimo -11.603,17, massimo 3.998,38.**

## Caso f: Come e, ma comprata da più di 5 anni: plusvalenza zero

### 1. Prezzi

- Copertura: bagno 15 + serramenti 15 = **30**; cambio di stato: **no, interpolazione** (soglia ≥ 80; «ottimo» solo con impianti, termici, bagno, cucina, serramenti)
- Oggi, OMI normale: 1.300,00–1.550,00 €/m²; stato superiore ottimo: 1.750,00–2.400,00 €/m²
- €/m² dopo i lavori: min 1.300,00 + 0,3 × (1.750,00 − 1.300,00) = 1.435,00; max 1.550,00 + 0,3 × (2.400,00 − 1.550,00) = 1.805,00
- Prezzo oggi: 1.300,00–1.550,00 × 100 = **130.000,00 – 155.000,00**
- Prezzo dopo i lavori: 1.435,00–1.805,00 × 100 = **143.500,00 – 180.500,00**
- Aumento di valore: 143.500,00 − 130.000,00 = 13.500,00; 180.500,00 − 155.000,00 = 25.500,00 → **minimo 13.500,00, massimo 25.500,00**

### 2. Costo lavori (bagni: 2; finestre: ceil(100/12) = 9)

| Lavoro | Codice min / max | u.m. | Quantità | Prezzo min / max | Importo min | Importo max |
|---|---|---|---|---|---|---|
| Bagno | VEN26-01.05.26.a | cad | 8 | 26,88 / 26,88 | 215,04 | 215,04 |
| Bagno | VEN26-01.05.15.00 | m² | 40 | 8,93 / 8,93 | 357,20 | 357,20 |
| Bagno | VEN26-01.05.21.c | m² | 10 | 26,43 / 26,43 | 264,30 | 264,30 |
| Bagno | VEN26-01.13.07.00 | m² | 10 | 26,15 / 26,15 | 261,50 | 261,50 |
| Bagno | VEN26-01.14.04.a / VEN26-01.14.04.b | m² | 50 | 50,64 / 96,44 | 2.532,00 | 4.822,00 |
| Bagno | VEN26-11.03.36.01 / VEN26-11.03.36.02 | cad | 2 | 271,85 / 291,11 | 543,70 | 582,22 |
| Bagno | VEN26-11.03.10.01 / VEN26-11.03.10.02 | cad | 2 | 321,56 / 438,32 | 643,12 | 876,64 |
| Bagno | VEN26-11.03.16.04 / VEN26-11.03.16.05 | cad | 2 | 252,63 / 366,93 | 505,26 | 733,86 |
| Bagno | VEN26-11.03.30.01 / VEN26-11.03.30.02 | cad | 2 | 177,28 / 297,93 | 354,56 | 595,86 |
| Bagno | VEN26-11.03.02.01 | cad | 2 | 225,35 / 225,35 | 450,70 | 450,70 |
| Bagno | VEN26-11.02.11.01 | cad | 2 | 168,41 / 168,41 | 336,82 | 336,82 |
| Bagno | VEN26-11.02.11.02 | cad | 2 | 168,41 / 168,41 | 336,82 | 336,82 |
| Bagno | VEN26-11.02.38.01 | cad | 2 | 328,20 / 328,20 | 656,40 | 656,40 |
| Bagno | VEN26-11.02.03.01 | cad | 2 | 124,92 / 124,92 | 249,84 | 249,84 |
| Bagno | VEN26-11.02.01.01 | cad | 8 | 54,50 / 54,50 | 436,00 | 436,00 |
| Bagno | VEN26-11.03.33.02 / VEN26-11.03.33.07 | m | 16 | 10,47 / 26,57 | 167,52 | 425,12 |
| **Bagno — totale** | | | | | **8.310,78** | **11.600,32** |
| Serramenti | VEN26-01.05.07.a | m² | 16,2 | 27,10 / 27,10 | 439,02 | 439,02 |
| Serramenti | VEN26-01.25.25.c / VEN26-01.25.25.g | m² | 16,2 | 485,13 / 590,53 | 7.859,11 | 9.566,59 |
| **Serramenti — totale** | | | | | **8.298,13** | **10.005,61** |

- Lavori: 16.608,91 – 21.605,93
- Costi accessori e imprevisti 10%: 1.660,89 – 2.160,59
- Imponibile: 18.269,80 – 23.766,52
- IVA 10%: 1.826,98 – 2.376,65
- **Costo lavori IVA compresa: minimo 20.096,78, massimo 26.143,17**

### 3. Detrazione (solo scenario «resti proprietario»)

- Aliquota 2026, altro immobile: 36%
- Su costo minimo 20.096,78: base 20.096,78 × 0,36 = **7.234,84** (10 rate da 723,48)
- Su costo massimo 26.143,17: base 26.143,17 × 0,36 = **9.411,54** (10 rate da 941,15)

### 4. Plusvalenza

- Non calcolata: comprata da più di 5 anni → imposta 0 in entrambe le vendite.

### 5. Guadagno netto dei lavori

| Se resti proprietario | Calcolo | Esito |
|---|---|---|
| Costo netto | min 20.096,78 − 7.234,84 = 12.861,94; max 26.143,17 − 9.411,54 = 16.731,63 | |
| Guadagno minimo | 13.500,00 − 16.731,63 | **-3.231,63** |
| Guadagno massimo | 25.500,00 − 12.861,94 | **12.638,06** |

Se vendi: (prezzo dopo − imposta dopo − costo lavori) − (prezzo oggi − imposta oggi), sulle quattro combinazioni.

| Prezzi | Costo | Netto vendita com’è | di cui imposta plusvalenza com’è | Netto vendita dopo (già senza costo lavori) | di cui imposta plusvalenza dopo | Guadagno |
|---|---|---|---|---|---|---|
| min | min | 130.000,00 − 0,00 = 130.000,00 | 0,00 | 143.500,00 − 0,00 − 20.096,78 = 123.403,22 | 0,00 | -6.596,78 |
| min | max | 130.000,00 − 0,00 = 130.000,00 | 0,00 | 143.500,00 − 0,00 − 26.143,17 = 117.356,83 | 0,00 | -12.643,17 |
| max | min | 155.000,00 − 0,00 = 155.000,00 | 0,00 | 180.500,00 − 0,00 − 20.096,78 = 160.403,22 | 0,00 | 5.403,22 |
| max | max | 155.000,00 − 0,00 = 155.000,00 | 0,00 | 180.500,00 − 0,00 − 26.143,17 = 154.356,83 | 0,00 | -643,17 |

**Guadagno se vendi dopo i lavori: minimo -12.643,17, massimo 5.403,22.**
