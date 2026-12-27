// src/dati.js — ogni valore con fonte e data (vedi FONTI.md).

// <OMI:inizio> generato da tools/aggiorna-omi.mjs — non modificare a mano
export const OMI = {
  "semestre": "20261",
  "etichetta": "1° semestre 2026",
  "fonte": "Agenzia delle Entrate, Banca dati delle quotazioni immobiliari (OMI)",
  "url": "https://www1.agenziaentrate.gov.it/servizi/Consultazione/ricerca.htm",
  "tipologia": "Abitazioni civili",
  "comune": "Vicenza (L840)",
  "origine": "pagine salvate fonti/omi-2026-1",
  "generato": "2026-12-27",
  "unita": "€/m² superficie lorda (L)",
  "zone": {
    "B4": {
      "nome": "Centro storico",
      "descrizioneOmi": "Centrale – NUCLEO CENTRALE STORICO",
      "statoPrevalente": "normale",
      "superficie": "L",
      "valori": {
        "ottimo": [
          2700,
          3700
        ],
        "normale": [
          1500,
          2050
        ],
        "scadente": [
          740,
          890
        ]
      }
    },
    "B5": {
      "nome": "Fuori le mura, a ridosso del centro",
      "descrizioneOmi": "Centrale – AREA ECCENTRICA DI CONTORNO DEL CENTRO STORICO.",
      "statoPrevalente": "normale",
      "superficie": "L",
      "valori": {
        "normale": [
          1400,
          1750
        ],
        "ottimo": [
          2100,
          2850
        ]
      }
    },
    "C1": {
      "nome": "Prima cintura residenziale",
      "descrizioneOmi": "Semicentrale – AREA DI ESPANSIONE RESIDENZIALE CIRCOSTANTE FASCIA CENTRALE",
      "statoPrevalente": "normale",
      "superficie": "L",
      "valori": {
        "normale": [
          1300,
          1550
        ],
        "ottimo": [
          1750,
          2400
        ],
        "scadente": [
          610,
          810
        ]
      }
    },
    "C2": {
      "nome": "Monte Berico",
      "descrizioneOmi": "Semicentrale – ZONA RESIDENZIALE DI PREGIO: MONTE BERICO",
      "statoPrevalente": "normale",
      "superficie": "L",
      "valori": {
        "normale": [
          1500,
          2000
        ],
        "ottimo": [
          2000,
          3100
        ]
      }
    },
    "D1": {
      "nome": "Riviera Berica",
      "descrizioneOmi": "Periferica – SVILUPPO EDILIZIO LUNGO ASSE VIARIO DELLA RIVIERA BERICA (AREA SUD)",
      "statoPrevalente": "normale",
      "superficie": "L",
      "valori": {
        "normale": [
          1050,
          1400
        ],
        "ottimo": [
          1600,
          1800
        ]
      }
    },
    "D2": {
      "nome": "Polegge, Laghetto, Saviabona, Anconetta, Ospedaletto",
      "descrizioneOmi": "Periferica – SVILUPPO EDILIZIO URBANO DI POLEGGE, LAGHETTO, SAVIABONA, ANCONETTA, OSPEDALETTO, S. PIO X, CA` BALBI, SETTECA`",
      "statoPrevalente": "normale",
      "superficie": "L",
      "valori": {
        "normale": [
          1100,
          1300
        ],
        "ottimo": [
          1650,
          2000
        ]
      }
    },
    "D3": {
      "nome": "Gogna, Ferrovieri, Pomari, viale Diaz",
      "descrizioneOmi": "Periferica – AREA RESIDENZIALE: GOGNA, FERROVIERI, POMARI, S.S. PASUBIO, VIALE DIAZ",
      "statoPrevalente": "normale",
      "superficie": "L",
      "valori": {
        "normale": [
          930,
          1300
        ],
        "ottimo": [
          1550,
          2050
        ]
      }
    },
    "D4": {
      "nome": "Zona industriale ovest",
      "descrizioneOmi": "Periferica – ZONA INDUSTRIALE SUD-OVEST",
      "statoPrevalente": "normale",
      "superficie": "L",
      "valori": {
        "normale": [
          800,
          1100
        ],
        "ottimo": [
          1350,
          1700
        ]
      }
    },
    "R1": {
      "nome": "Campagna nord",
      "descrizioneOmi": "Extraurbana – TERRITORIO AGRICOLO A NORD (TRA S.S. DEL PASUBIO E S.S. POSTUMIA)",
      "statoPrevalente": "normale",
      "superficie": "L",
      "valori": {
        "ottimo": [
          1250,
          1450
        ],
        "normale": [
          800,
          950
        ]
      }
    },
    "R2": {
      "nome": "Campagna ovest",
      "descrizioneOmi": "Extraurbana – TERRITORIO AGRICOLO A OVEST",
      "statoPrevalente": "ottimo",
      "superficie": "L",
      "valori": {
        "ottimo": [
          1250,
          1400
        ]
      }
    },
    "R3": {
      "nome": "Campagna sud",
      "descrizioneOmi": "Extraurbana – TERRITORIO AGRICOLO SUD (TRA RIVIERA BERICA E S. AGOSTINO)",
      "statoPrevalente": "normale",
      "superficie": "L",
      "valori": {
        "normale": [
          750,
          900
        ],
        "ottimo": [
          1250,
          1400
        ]
      }
    },
    "R4": {
      "nome": "Campagna est",
      "descrizioneOmi": "Extraurbana – TERRITORIO AGRICOLO A EST",
      "statoPrevalente": "normale",
      "superficie": "L",
      "valori": {
        "normale": [
          750,
          1000
        ],
        "ottimo": [
          1300,
          1450
        ]
      }
    },
    "R5": {
      "nome": "Campagna sud-est",
      "descrizioneOmi": "Extraurbana – TERRITORIO AGRICOLO A SUD-EST",
      "statoPrevalente": "normale",
      "superficie": "L",
      "valori": {
        "ottimo": [
          1300,
          1400
        ],
        "normale": [
          750,
          950
        ]
      }
    }
  }
};
// <OMI:fine>

// ---------------------------------------------------------------------------
// Dati non OMI. Ogni valore ha fonte e data; le ipotesi sono marcate:
//   P-MUSE = ipotesi di quantità decise da Muse il 27/12/2026 (FONTI.md §2.3)
//   P-CLI  = ipotesi di composizione proposte dalla CLI, da confermare (FONTI.md §2.4)
// ---------------------------------------------------------------------------

export const PREZZARIO = {
  nome: 'Prezzario regionale del Veneto, aggiornamento 2026',
  atto: 'DGR n. 486 del 09/06/2026 (BUR n. 75 del 12/06/2026), in vigore dal 1/7/2026',
  url: 'https://www.regione.veneto.it/web/lavori-pubblici/prezzario-regionale',
  file: 'fonti/prezzario/elenco-2026.ods',
  nota: 'Prezzi al netto dell’IVA; lavorazioni comprensive di spese generali e utile d’impresa (appalto pubblico).',
};

// IVA aggiunta ai prezzi del Prezzario (decisione Muse/Marco, 27/12/2026).
export const IVA = { aliquota: 0.10, nota: 'IVA 10% per interventi di recupero su abitazioni, applicata a tutte le voci.' };

// Prezzi unitari 2026 usati (€, IVA esclusa). Codice -> [descrizione, u.m., prezzo]
export const VOCI = {
  'VEN26-01.05.15.00': ['Demolizione rivestimenti ceramici', 'm²', 8.93],
  'VEN26-01.05.21.c': ['Demolizione pavimenti freddi e massetto di sottofondo', 'm²', 26.43],
  'VEN26-01.05.26.a': ['Smontaggio corpi sanitari', 'cad', 26.88],
  'VEN26-01.05.07.a': ['Demolizione serramenti esterni in legno', 'm²', 27.10],
  'VEN26-01.13.07.00': ['Massetto comune', 'm²', 26.15],
  'VEN26-01.14.04.a': ['Pavimento/rivestimento ceramico pressato omogeneo (gres), variante a', 'm²', 50.64],
  'VEN26-01.14.04.b': ['Pavimento/rivestimento ceramico pressato omogeneo (gres), variante b', 'm²', 96.44],
  'VEN26-01.28.05.a': ['Tinteggiatura a due mani, idropittura lavabile', 'm²', 21.53],
  'VEN26-01.28.06.00': ['Tinteggiatura a quattro mani, idropittura lavabile', 'm²', 36.28],
  'VEN26-01.25.25.c': ['Finestra PVC 2 ante a battente, Uw ≤ 1,67', 'm²', 485.13],
  'VEN26-01.25.25.g': ['Finestra PVC 1 anta a battente, Uw ≤ 1,30', 'm²', 590.53],
  'VEN26-01CAM.04.03.a': ['Cappotto EPS CAM, variante a', 'm²', 81.52],
  'VEN26-01CAM.04.03.g': ['Cappotto EPS CAM, variante g', 'm²', 129.89],
  'VEN26-21.01.85.a': ['Ponteggio a telaio: montaggio, nolo primo mese, smontaggio', 'm²', 17.41],
  'VEN26-10.01.44.03': ['Punto luce deviato, incassato IP40', 'cad', 126.22],
  'VEN26-10.01.44.10': ['Punto presa 2x10A+T, incassato IP40', 'cad', 93.53],
  'VEN26-10.01.44.18': ['Punto doppia presa, incassato IP40', 'cad', 129.37],
  'VEN26-10.01.56.02': ['Centralino da incasso 12 moduli', 'cad', 114.08],
  'VEN26-10.01.56.04': ['Centralino da incasso 36 moduli', 'cad', 167.64],
  'VEN26-10.01.13.02': ['Differenziale puro classe AC 2P 25A 30mA', 'cad', 99.54],
  'VEN26-10.01.13.03': ['Differenziale puro classe AC 2P 40A 30mA', 'cad', 151.18],
  'VEN26-11.03.36.01': ['Vaso in vetrochina a pavimento', 'cad', 271.85],
  'VEN26-11.03.36.02': ['Vaso in vetrochina sospeso', 'cad', 291.11],
  'VEN26-11.03.10.01': ['Bidet in vetrochina', 'cad', 321.56],
  'VEN26-11.03.10.02': ['Bidet in vetrochina sospeso', 'cad', 438.32],
  'VEN26-11.03.16.04': ['Lavabo in vetrochina 60x50', 'cad', 252.63],
  'VEN26-11.03.16.05': ['Lavabo in vetrochina con semicolonna', 'cad', 366.93],
  'VEN26-11.03.30.01': ['Piatto doccia 80x80', 'cad', 177.28],
  'VEN26-11.03.30.02': ['Piatto doccia 90x90', 'cad', 297.93],
  'VEN26-11.03.02.01': ['Cassetta di risciacquo da incasso', 'cad', 225.35],
  'VEN26-11.02.11.01': ['Gruppo monocomando per lavabo', 'cad', 168.41],
  'VEN26-11.02.11.02': ['Gruppo monocomando per bidet', 'cad', 168.41],
  'VEN26-11.02.38.01': ['Miscelatore termostatico da incasso per doccia', 'cad', 328.20],
  'VEN26-11.02.03.01': ['Set doccia completo', 'cad', 124.92],
  'VEN26-11.02.01.01': ['Coppia di prese acqua 1/2"', 'cad', 54.50],
  'VEN26-11.03.33.02': ['Scarico PE-HD D=40', 'm', 10.47],
  'VEN26-11.03.33.04': ['Scarico PE-HD D=63', 'm', 13.89],
  'VEN26-11.03.33.07': ['Scarico PE-HD D=110', 'm', 26.57],
  'VEN26-12.02.84a.01': ['Pompa di calore aria/acqua R290 5 kW', 'cad', 5663.32],
  'VEN26-12.02.84a.02': ['Pompa di calore aria/acqua R290 8 kW', 'cad', 6091.23],
  'VEN26-12.02.48.02': ['Radiatore in alluminio interasse 600', 'kW', 173.15],
  'VEN26-12.02.75.02': ['Valvola termostatica per radiatore 1/2"', 'cad', 60.95],
};

// Regole di quantità. q = { tipo, ... }:
//   fisso n            -> n (per alloggio)
//   perBagno n         -> n × numero bagni
//   perM2 k            -> k × m²
//   finestre m2        -> ceil(m²/12) × m2 per finestra
//   finestreN n        -> ceil(m²/12) × n
//   perM2Ceil k        -> ceil(k × m²)
// Ogni riga ha prezzo [codice minimo, codice massimo]: forchetta sempre su due voci reali.
export const LAVORI = {
  bagno: { etichetta: 'Bagno', regola: 'a corpo per bagno: 1 fino a 90 m², 2 oltre (P-MUSE)', righe: [
    { v: ['VEN26-01.05.26.a', 'VEN26-01.05.26.a'], q: { tipo: 'perBagno', n: 4 }, ip: 'P-CLI: 4 sanitari smontati' },
    { v: ['VEN26-01.05.15.00', 'VEN26-01.05.15.00'], q: { tipo: 'perBagno', n: 20 }, ip: 'P-CLI: 20 m² di rivestimento' },
    { v: ['VEN26-01.05.21.c', 'VEN26-01.05.21.c'], q: { tipo: 'perBagno', n: 5 }, ip: 'P-CLI: 5 m² di pavimento' },
    { v: ['VEN26-01.13.07.00', 'VEN26-01.13.07.00'], q: { tipo: 'perBagno', n: 5 }, ip: 'P-CLI: 5 m² di massetto' },
    { v: ['VEN26-01.14.04.a', 'VEN26-01.14.04.b'], nome: 'Gres porcellanato, fornitura e posa (varianti a–b)', q: { tipo: 'perBagno', n: 25 }, ip: 'P-CLI: 25 m² di gres (5 pavimento + 20 pareti)' },
    { v: ['VEN26-11.03.36.01', 'VEN26-11.03.36.02'], nome: 'Vaso in vetrochina, a pavimento o sospeso', q: { tipo: 'perBagno', n: 1 } },
    { v: ['VEN26-11.03.10.01', 'VEN26-11.03.10.02'], nome: 'Bidet in vetrochina, a pavimento o sospeso', q: { tipo: 'perBagno', n: 1 } },
    { v: ['VEN26-11.03.16.04', 'VEN26-11.03.16.05'], nome: 'Lavabo in vetrochina, con o senza semicolonna', q: { tipo: 'perBagno', n: 1 } },
    { v: ['VEN26-11.03.30.01', 'VEN26-11.03.30.02'], nome: 'Piatto doccia, da 80x80 a 90x90', q: { tipo: 'perBagno', n: 1 } },
    { v: ['VEN26-11.03.02.01', 'VEN26-11.03.02.01'], q: { tipo: 'perBagno', n: 1 } },
    { v: ['VEN26-11.02.11.01', 'VEN26-11.02.11.01'], q: { tipo: 'perBagno', n: 1 } },
    { v: ['VEN26-11.02.11.02', 'VEN26-11.02.11.02'], q: { tipo: 'perBagno', n: 1 } },
    { v: ['VEN26-11.02.38.01', 'VEN26-11.02.38.01'], q: { tipo: 'perBagno', n: 1 } },
    { v: ['VEN26-11.02.03.01', 'VEN26-11.02.03.01'], q: { tipo: 'perBagno', n: 1 } },
    { v: ['VEN26-11.02.01.01', 'VEN26-11.02.01.01'], q: { tipo: 'perBagno', n: 4 }, ip: 'P-CLI: 4 coppie di prese acqua' },
    { v: ['VEN26-11.03.33.02', 'VEN26-11.03.33.07'], nome: 'Scarichi in PE-HD, da D40 a D110', q: { tipo: 'perBagno', n: 8 }, ip: 'P-CLI: 8 m di scarichi' },
  ] },
  cucina: { etichetta: 'Cucina (opere e impianti, senza arredo)', regola: 'a corpo, una (P-MUSE)', righe: [
    { v: ['VEN26-01.05.15.00', 'VEN26-01.05.15.00'], q: { tipo: 'fisso', n: 6 }, ip: 'P-CLI: 6 m² di rivestimento' },
    { v: ['VEN26-01.14.04.a', 'VEN26-01.14.04.b'], nome: 'Gres porcellanato, fornitura e posa (varianti a–b)', q: { tipo: 'fisso', n: 6 }, ip: 'P-CLI: 6 m² di gres a parete' },
    { v: ['VEN26-11.02.01.01', 'VEN26-11.02.01.01'], q: { tipo: 'fisso', n: 1 } },
    { v: ['VEN26-11.03.33.02', 'VEN26-11.03.33.04'], nome: 'Scarico in PE-HD, da D40 a D63', q: { tipo: 'fisso', n: 3 }, ip: 'P-CLI: 3 m di scarico' },
    { v: ['VEN26-10.01.44.10', 'VEN26-10.01.44.18'], nome: 'Punti presa, singola o doppia', q: { tipo: 'fisso', n: 6 }, ip: 'P-CLI: 6 punti presa' },
  ] },
  impianti: { etichetta: 'Impianto elettrico', regola: 'al m² di superficie (P-MUSE)', righe: [
    { v: ['VEN26-10.01.44.10', 'VEN26-10.01.44.03'], nome: 'Punti luce e presa incassati', q: { tipo: 'perM2', k: 0.5 }, ip: 'P-CLI: 0,5 punti per m²' },
    { v: ['VEN26-10.01.56.02', 'VEN26-10.01.56.04'], nome: 'Centralino da incasso, da 12 a 36 moduli', q: { tipo: 'fisso', n: 1 }, ip: 'P-CLI: un centralino' },
    { v: ['VEN26-10.01.13.02', 'VEN26-10.01.13.03'], nome: 'Interruttori differenziali, da 25 a 40 A', q: { tipo: 'fisso', n: 2 }, ip: 'P-CLI: due differenziali' },
  ] },
  termici: { etichetta: 'Impianto termico', regola: 'a corpo (P-MUSE)', righe: [
    { v: ['VEN26-12.02.84a.01', 'VEN26-12.02.84a.02'], nome: 'Pompa di calore aria/acqua, da 5 a 8 kW', q: { tipo: 'fisso', n: 1 }, ip: 'P-CLI: pompa di calore 5–8 kW (non caldaia a gas: esclusa dalla detrazione)' },
    { v: ['VEN26-12.02.48.02', 'VEN26-12.02.48.02'], q: { tipo: 'perM2', k: 0.1 }, ip: 'P-CLI: 0,1 kW di radiatori per m²' },
    { v: ['VEN26-12.02.75.02', 'VEN26-12.02.75.02'], q: { tipo: 'perM2Ceil', k: 0.1 }, ip: 'P-CLI: una valvola ogni 10 m², per eccesso' },
  ] },
  serramenti: { etichetta: 'Serramenti', regola: 'una finestra ogni 12 m², per eccesso (P-MUSE)', righe: [
    { v: ['VEN26-01.05.07.a', 'VEN26-01.05.07.a'], q: { tipo: 'finestre', m2: 1.8 }, ip: 'P-CLI: 1,8 m² per finestra' },
    { v: ['VEN26-01.25.25.c', 'VEN26-01.25.25.g'], nome: 'Finestre in PVC, da 2 ante Uw ≤ 1,67 a 1 anta Uw ≤ 1,30', q: { tipo: 'finestre', m2: 1.8 }, ip: 'P-CLI: 1,8 m² per finestra' },
  ] },
  pavimenti: { etichetta: 'Pavimenti', regola: 'al m² sull’85% della superficie (P-MUSE)', righe: [
    { v: ['VEN26-01.05.21.c', 'VEN26-01.05.21.c'], q: { tipo: 'perM2', k: 0.85 } },
    { v: ['VEN26-01.13.07.00', 'VEN26-01.13.07.00'], q: { tipo: 'perM2', k: 0.85 } },
    { v: ['VEN26-01.14.04.a', 'VEN26-01.14.04.b'], nome: 'Gres porcellanato, fornitura e posa (varianti a–b)', q: { tipo: 'perM2', k: 0.85 } },
  ] },
  tinteggiatura: { etichetta: 'Tinteggiatura completa', regola: 'm² di parete = 2,6 × superficie (P-MUSE)', righe: [
    { v: ['VEN26-01.28.05.a', 'VEN26-01.28.06.00'], nome: 'Tinteggiatura con idropittura lavabile, da due a quattro mani', q: { tipo: 'perM2', k: 2.6 } },
  ] },
  cappotto: { etichetta: 'Cappotto / facciata', regola: 'm² di facciata indicati da chi compila; valore proposto 1,2 × superficie (P-MUSE)',
    avvertenza: 'In condominio richiede la delibera dell’assemblea e il costo è la quota di competenza, non l’intera facciata.', righe: [
    { v: ['VEN26-01CAM.04.03.a', 'VEN26-01CAM.04.03.g'], nome: 'Cappotto in EPS (CAM), varianti a–g', q: { tipo: 'facciata' }, ip: 'm² di facciata' },
    { v: ['VEN26-21.01.85.a', 'VEN26-21.01.85.a'], q: { tipo: 'facciata' }, ip: 'P-CLI: ponteggio sulla stessa superficie, un mese' },
  ] },
};

// Facciata proposta quando il cappotto è spuntato (P-MUSE, 27/12/2026): modificabile in pagina.
export const FACCIATA_PROPOSTA = 1.2;

// Costi accessori e imprevisti (P-MUSE, 27/12/2026): % del costo lavori prima dell'IVA.
export const ACCESSORI = { aliquota: 0.10, etichetta: 'Costi accessori e imprevisti',
  nota: 'Copre solo in parte discarica, assistenze murarie, pratiche edilizie e tecnico.' };

// Stato attuale -> stato OMI (FONTI.md §1.4, decisione 1).
export const STATI_SCHEDA = {
  'da ristrutturare': 'scadente',
  'da aggiornare': 'normale',
  'in ordine': 'normale',
};
// Correzione di metodo del 27/12/2026 (Marco, verificata da Muse): lo stato OMI è un giudizio complessivo
// sull'unità; un singolo intervento sposta il valore dentro la forchetta dello stato attuale.
export const STATO_SUPERIORE = { scadente: 'normale', normale: 'ottimo' };
// Pesi di copertura [P-MUSE, da validare]: totale 100.
export const PESI = { bagno: 15, cucina: 15, impianti: 15, termici: 15, serramenti: 15, pavimenti: 10, cappotto: 10, tinteggiatura: 5 };
// Cambio di stato pieno: copertura >= soglia E tutti gli «impianti» E almeno uno tra «unoTra».
// Decisione Muse 2026-12-27: «ottimo» solo con ristrutturazione integrale (soglia + tutti i cinque); soglia senza i cinque = un solo stato.
export const CAMBIO_STATO = { soglia: 80, integrale: ['impianti', 'termici', 'bagno', 'cucina', 'serramenti'],
  testo: 'Un solo intervento non cambia la classe dell’immobile: alza il valore dentro la sua fascia. La fascia superiore si raggiunge con una ristrutturazione completa.' };

// Stima derivata dello Scadente dove OMI non lo pubblica (decisione 1).
// Rapporto = media dei rapporti Scadente/Normale di B4 e C1 (OMI 1-2026), separato per min e max, 4 decimali.
export const SCADENTE_DERIVATO = {
  zoneBase: ['B4', 'C1'],
  rapportoMin: 0.4813, // (740/1500 + 610/1300) / 2 = (0,493333 + 0,469231) / 2 = 0,481282
  rapportoMax: 0.4784, // (890/2050 + 810/1550) / 2 = (0,434146 + 0,522581) / 2 = 0,478363
  etichetta: 'stima derivata',
};

// Detrazione (FONTI.md §3). Aliquote per anno di pagamento: mai aliquote non in vigore.
export const DETRAZIONE = {
  tetto: 96000,
  rate: 10,
  aliquote: {
    2026: { principale: 0.50, altro: 0.36, fonte: 'art. 16 c. 1 D.L. 63/2013 come modificato da L. 199/2025 art. 1 c. 22' },
    2027: { principale: 0.36, altro: 0.30, fonte: 'art. 16 c. 1 D.L. 63/2013 vigente al 27/12/2026',
      nota: 'Salvo la proroga in approvazione, oggi non ancora legge.' },
  },
};

// Plusvalenza (artt. 67 e 68 TUIR, verificati il 27/12/2026; FONTI.md §6).
export const PLUSVALENZA = {
  anni: 5,
  aliquota: 0.26,
  fonte: 'art. 67 c. 1 lett. b) e art. 68 c. 1 TUIR (D.P.R. 917/1986); imposta sostitutiva art. 1 c. 496 L. 266/2005, 26%',
  nota: 'Stima del caso semplice: imposta sostitutiva del 26% chiesta al notaio nell’atto. In alternativa la plusvalenza si dichiara con l’IRPEF ordinaria, con un’imposta che dipende dal tuo reddito.',
  esenzione: 'Esente se la casa è stata abitazione principale tua o dei familiari per la maggior parte del periodo tra acquisto e vendita: qui vale la risposta a «È la casa in cui vivi?». Esenti anche le case ereditate.',
  nonConteggiata: 'Possibile plusvalenza non conteggiata: manca il prezzo d’acquisto.',
};
export const SUPERBONUS = {
  testo: 'Con lavori Superbonus (cessione del credito o sconto in fattura) la plusvalenza segue regole speciali per 10 anni dalla fine dei lavori (art. 67 c. 1 lett. b-bis TUIR). Qui non viene calcolata: serve un professionista.',
};
export const PRIMA_CASA = {
  testo: 'Se hai comprato con le agevolazioni prima casa e vendi entro 5 anni senza ricomprare un’altra abitazione principale entro un anno, perdi lo sconto sulle imposte d’acquisto: dovrai restituire la differenza con una sanzione del 30% e gli interessi. L’importo lo calcola il notaio sul tuo atto d’acquisto.',
  fonte: 'Nota II-bis, c. 4, art. 1 Tariffa parte I, D.P.R. 131/1986; termine di un anno confermato da AdE, risposta a interpello 2025 (il termine di due anni della L. 207/2024 riguarda solo la vendita della casa già posseduta, c. 4-bis).',
};

