# FONTI — Progetto 6 «Vendere ora o dopo i lavori?»

Sosta S1 (solo dati). Raccolta del 27 dicembre 2026. Nessun calcolo, nessuna interfaccia.
Legenda: **[V]** dato verificato alla fonte · **[P]** proposta da approvare (Muse/Marco) · **[!]** punto aperto che cambia il motore.

---

## 1. Quotazioni OMI — Vicenza città (L840)

**[V] Fonte:** Agenzia delle Entrate, Banca dati delle quotazioni immobiliari, consultazione per zona
(`https://www1.agenziaentrate.gov.it/servizi/Consultazione/ricerca.htm` → `risultato.php`), destinazione Residenziale.
È la stessa banca dati che Geopoi mostra su mappa (`https://www1.agenziaentrate.gov.it/servizi/geopoi_omi/index.php`).

- **Semestre: 1° semestre 2026** (ultimo disponibile al 27/12/2026; l'elenco semestri parte da «1 - 2026»).
- Valori di compravendita in €/m², **superficie Lorda (L)** in tutte le righe.
- Lo stato in MAIUSCOLO è quello più frequente nella zona (definizione OMI riportata in pagina).
- Pagine originali salvate in `fonti/omi-2026-1/res_<zona>.html` (13 file), per riscontro.

### 1.1 Abitazioni civili (tipologia usata dal motore) — €/m² lordo, 1-2026

| Zona | Descrizione OMI | Ottimo | Normale | Scadente |
|---|---|---|---|---|
| B4 | Centrale – Nucleo centrale storico | 2.700–3.700 | **1.500–2.050** | 740–890 |
| B5 | Centrale – Area eccentrica di contorno del centro storico | 2.100–2.850 | **1.400–1.750** | — |
| C1 | Semicentrale – Espansione residenziale circostante fascia centrale | 1.750–2.400 | **1.300–1.550** | 610–810 |
| C2 | Semicentrale – Zona residenziale di pregio: Monte Berico | 2.000–3.100 | **1.500–2.000** | — |
| D1 | Periferica – Asse viario della Riviera Berica (area sud) | 1.600–1.800 | **1.050–1.400** | — |
| D2 | Periferica – Polegge, Laghetto, Saviabona, Anconetta, Ospedaletto… | 1.650–2.000 | **1.100–1.300** | — |
| D3 | Periferica – Gogna, Ferrovieri, Pomari, S.S. Pasubio, viale Diaz | 1.550–2.050 | **930–1.300** | — |
| D4 | Periferica – Zona industriale sud-ovest (prevalente: capannoni) | 1.350–1.700 | **800–1.100** | — |
| R1 | Extraurbana – Agricolo nord (tra S.S. Pasubio e S.S. Postumia) | 1.250–1.450 | **800–950** | — |
| R2 | Extraurbana – Agricolo ovest | **1.250–1.400** | — | — |
| R3 | Extraurbana – Agricolo sud (tra Riviera Berica e S. Agostino) | 1.250–1.400 | **750–900** | — |
| R4 | Extraurbana – Agricolo est | 1.300–1.450 | **750–1.000** | — |
| R5 | Extraurbana – Agricolo sud-est | 1.300–1.400 | **750–950** | — |

«—» = la banca dati non pubblica quel valore per la zona. Nota descrizione D2: troncata dalla banca dati («OSP...»).

### 1.2 Altre tipologie pubblicate (per completezza; non usate salvo decisione)

| Zona | Tipologia | Stato | €/m² |
|---|---|---|---|
| B4 | Abit. tipo economico | Ottimo / NORMALE / Scadente | 1.800–2.100 / 1.250–1.600 / 490–680 |
| B5 | Abit. tipo economico | Ottimo / NORMALE | 1.550–1.900 / 840–1.250 |
| B5 | Ville e villini | Ottimo / NORMALE | 2.200–2.900 / 1.600–1.900 |
| C1 | Abit. tipo economico | NORMALE (Ottimo: solo locazione) | 950–1.300 |
| C1 | Ville e villini | OTTIMO | 2.200–2.700 |
| C2 | Ville e villini | NORMALE / Ottimo | 1.900–2.500 / 2.900–3.900 |
| D2 | Abit. tipo economico / Ville OTTIMO | — | 910–1.250 / 1.850–2.300 |
| D3 | Abit. tipo economico / Ville OTTIMO | — | 840–950 / 1.700–2.150 |
| D4 | Ville e villini | OTTIMO | 1.550–2.000 |
| R3 | Ville e villini | NORMALE / Ottimo | 1.250–1.400 / 1.700–2.400 |
| R4 | Ville e villini | OTTIMO | 1.600–2.050 |

### 1.3 [P] Nomi d'uso delle zone (interfaccia senza codici)

Tratti dalle descrizioni OMI; da confermare da Marco/Muse (conoscenza locale). Il perimetro esatto resta quello di Geopoi.

| Zona | Nome d'uso proposto |
|---|---|
| B4 | Centro storico |
| B5 | Fuori le mura, a ridosso del centro |
| C1 | Prima cintura residenziale |
| C2 | Monte Berico |
| D1 | Riviera Berica |
| D2 | Polegge, Laghetto, Saviabona, Anconetta, Ospedaletto |
| D3 | Gogna, Ferrovieri, Pomari, viale Diaz |
| D4 | Zona industriale ovest |
| R1–R5 | Campagna (nord / ovest / sud / est / sud-est) — oppure escluse, vedi [!] 1.4 |

### 1.4 [!] Punti aperti sulle quotazioni

1. **Lo stato «Scadente» esiste solo in B4 e C1.** In 11 zone su 13 «da ristrutturare» non ha una quotazione OMI. Opzioni:
   a) «da ristrutturare» disponibile solo in B4 e C1; altrove la scelta non compare;
   b) nelle altre zone usare «Normale» anche per «da ristrutturare», dichiarandolo (il guadagno risulterebbe sovrastimato in quel caso: il prezzo di partenza è più alto del reale);
   c) un coefficiente di riduzione ricavato dal rapporto Scadente/Normale di B4 e C1 — **sconsigliato**: è un dato costruito, non pubblicato.
2. **«Da aggiornare» e «in ordine»** cadono entrambi su «Normale»: OMI ha tre stati, la scheda ne ha tre, ma non coincidono. Proposta: da ristrutturare → Scadente; da aggiornare → Normale; in ordine → Normale (prezzo oggi uguale, differiscono solo i lavori spuntati). Alternativa: togliere «in ordine» dagli stati di partenza.
3. **R2** ha solo «Ottimo»: senza stato di partenza la zona non è calcolabile. Proposta: escludere R2, o tutte le R (poche compravendite, campagna).
4. **D4** ha come tipologia prevalente i capannoni: le quotazioni residenziali ci sono, ma la zona è poco rappresentativa. Da decidere se tenerla.
5. **Superficie:** OMI è al m² **lordo**; la scheda chiede m² commerciali. Proposta: trattarli come equivalenti con avvertenza (la superficie commerciale comprende quote di balconi e cantine, la lorda OMI no).
6. Lo stato «Ottimo» è la quotazione di arrivo. Non c'è uno stato «nuovo» separato: una ristrutturazione completa non viene valutata sopra «Ottimo».

### 1.5 [V] Aggiornamento semestrale — `tools/aggiorna-omi.mjs`

Le quotazioni stanno solo in `src/dati.js`, nel blocco `OMI` tra i marcatori `<OMI:inizio>` / `<OMI:fine>`. Ogni zona ha nome d'uso, descrizione OMI, stato prevalente, superficie e valori per stato; il blocco ha semestre, fonte, URL, origine e data di generazione. Il blocco attuale è stato generato dalle pagine salvate del 1-2026.

Tre modi di dare il nuovo semestre:
- `node tools/aggiorna-omi.mjs --csv QI_…_VALORI.csv`: file delle forniture OMI dell'Agenzia, scaricato con le credenziali dell'utente;
- `node tools/aggiorna-omi.mjs --html <cartella>`: pagine `risultato.php` salvate;
- `node tools/aggiorna-omi.mjs --scarica 20262 --salva fonti/omi-2026-2`: consultazione online, con salvataggio delle pagine come prova.

`--prova` mostra il rapporto senza scrivere niente. Lo strumento:
- conserva i nomi d'uso da `tools/zone-nomi.json`;
- segnala zone mancanti o aggiunte, stati comparsi o scomparsi, variazioni di min o max oltre il 30%, nomi d'uso mancanti, semestre uguale o più vecchio di quello presente;
- non tocca il resto di `dati.js`.

Collaudo: `--scarica 20252 --prova` legge 13 zone e segnala il semestre più vecchio. Test: `node --test tests/` dà 4 esiti su 4 positivi.

Flusso a ogni semestre (SPEC-CLI.md): la CLI esegue lo strumento e la suite; Muse riscontra almeno 3 zone su Geopoi; Marco dà l'OK; nuovo commit e indirizzo GitHack; si aggiornano l'iframe e il Registro URL. Scadenze da registrare nel Registro di manutenzione: l'Agenzia pubblica i semestri in genere con alcuni mesi di ritardo. La data esatta non l'ho verificata, va presa dal calendario OMI.

---

## 2. Prezzario Regione del Veneto — voci di cantiere

**[V] Fonte:** Prezzario regionale dei lavori pubblici, aggiornamento 2025, **DGR n. 571 del 29/05/2025** (BUR n. 68 del 30/05/2025), in vigore dal 1/7/2025.
Pagina: `https://www.regione.veneto.it/article-detail?articleGroupId=10777&articleId=14227203`.
Allegato B «Elenco prezzi» (1.696 pagine) scaricato in `fonti/prezzario/elenco-2025.pdf`; estratto completo leggibile da macchina in `fonti/prezzario/voci-2025.csv` (10.052 voci, colonne: codice, gruppo, descrizione, u.m., prezzo, riga del testo).

### 2.0 [!] Prima di usarle

1. **Esiste il Prezzario 2026.** DGR n. 486 del 09/06/2026 (BUR n. 75 del 12/06/2026), in vigore dal 1/7/2026, ora vigente; pubblicato anche in formato aperto (.ods/.xml) su `https://www.regione.veneto.it/web/lavori-pubblici/prezzario-regionale`. La specifica indica il 2025: ho raccolto il 2025 come richiesto. **Proposta: passare al 2026** (stessa struttura, valori più recenti). Serve una decisione.
2. **IVA esclusa:** la Relazione illustrativa 2025 dichiara i prezzi «al netto dell'I.V.A.» (`fonti/prezzario/relazione-2025.pdf`). Un privato paga in genere IVA al 10% sulla manutenzione/ristrutturazione abitativa, e la detrazione si calcola sulla spesa IVA compresa. **Da decidere** se il motore aggiunge l'IVA, e da quale fonte prende l'aliquota.
3. **Prezzi da appalto pubblico:** le lavorazioni finite comprendono spese generali (15%, Relazione 2025) e utile d'impresa. Il prezzo di un cantiere privato può discostarsi in entrambe le direzioni; va scritto in pagina.
4. **I prezzi sono unitari** (€/m² di pavimento, €/m² di parete, €/cad di sanitario o punto elettrico), **non €/m² di casa.** Per passare a una forchetta per m² commerciale servono coefficienti di quantità (m² di pareti per m² di pavimento, numero di punti luce, di finestre, di sanitari). **Il Prezzario non li fornisce.** Vanno decisi e dichiarati come ipotesi [P], o forniti da un tecnico. Non li ho fissati.
5. **Cucina:** il Prezzario contiene impianti e finiture, non mobili né elettrodomestici. «Cucina» può coprire solo opere murarie, impianti e rivestimenti; l'arredo resta fuori, perché non c'è una fonte.

### 2.1 Voci estratte per lavoro (prezzi 2025, IVA esclusa)

**Demolizioni e smaltimento (comuni a più lavori)**
| Codice | Voce | u.m. | € |
|---|---|---|---|
| VEN25-01.05.19.c | Demolizione pavimenti freddi e battiscopa | m² | 15,27 |
| VEN25-01.05.21.c | Demolizione pavimenti freddi e massetto di sottofondo | m² | 25,65 |
| VEN25-01.05.15.00 | Demolizione rivestimenti ceramici | m² | 8,70 |
| VEN25-01.05.16.a | Demolizione intonaci interni su laterizio | m² | 16,45 |
| VEN25-01.05.26.a | Smontaggio corpi sanitari | cad | 26,25 |
| VEN25-01.05.07.a | Demolizione serramenti esterni in legno | m² | 26,38 |
| VEN25-14.33.15 | Trasferimento, stoccaggio e conferimento in discarica | m³ | 131,81 |

**Pavimenti**
| Codice | Voce | u.m. | € |
|---|---|---|---|
| VEN25-01.13.07 | Massetto comune | m² | 25,31 |
| VEN25-01.13.20 | Massetto autolivellante | m² | 19,46–20,20 |
| VEN25-01.14.04.a–d | Pavimento ceramico pressato omogeneo (gres), fornitura e posa | m² | 49,60–92,02 |
| VEN25-01.14.43 | Gres porcellanato colorato | m² | 63,97–68,18 |
| VEN25-01.14.09.a–c | Battiscopa ceramico pressato omogeneo | m | 16,47–46,65 |
| VEN25-01.15.04 / .06 | Parquet listoni prefiniti | m² | 116,22–227,36 |
| VEN25-01.15.17 | Levigatura e verniciatura parquet esistente | m² | 61,26 |

**Tinteggiatura completa**
| Codice | Voce | u.m. | € |
|---|---|---|---|
| VEN25-01.28.05 | Tinteggiatura a due mani, idropittura lavabile, locali/alloggi | m² | 20,97 |
| VEN25-01.28.06 | Tinteggiatura a quattro mani, idropittura lavabile | m² | 35,36 |
| VEN25-01.28.01 | Dipintura edifici di civile abitazione | m² | 9,96–12,31 |
| VEN25-01.28.10 | Rasatura a gesso pareti esistenti | m² | 18,37 |
| VEN25-01CAM.06.01 | Verniciatura interni CAM su intonaco nuovo | m² | 11,01–14,89 |

**Serramenti**
| Codice | Voce | u.m. | € |
|---|---|---|---|
| VEN25-01.25.25 | Serramenti in PVC (16 varianti) | m² | 91,64–677,69 |
| VEN25-01.23.24 | Infissi esterni in legno, finestre e portefinestre | m² | 934,58–1.689,28 |
| VEN25-01.25.09 / .10 | Alluminio taglio termico, 1 o 2 battenti | cad | 832,04–1.608,40 |
| VEN25-01.25.28 | Avvolgibili, controtelai, cassonetti | m² | 81,85–101,14 |
| VEN25-01.23.40–.43 | Sostituzione portoncino blindato classe 3 | cad / m² | 1.556,38–2.987,68 |
| VEN25-01.23.02 | Porte interne tamburate impiallacciate | cad | 315,91–916,66 |

Nota: la forbice del PVC (91–677 €/m²) dipende da dimensione e tipo di apertura. Prima di usarla vanno lette le 16 sottovoci (righe indicate nel CSV) e scelta una fascia per finestre residenziali standard. [P]

**Bagno** (sanitari, rubinetteria, rivestimenti; impianto idrico/scarichi in «Impianti»)
| Codice | Voce | u.m. | € |
|---|---|---|---|
| VEN25-11.03.36 | Vaso in vetrochina | cad | 241,30–258,02 |
| VEN25-11.03.10 | Bidet in vetrochina | cad | 285,09–388,68 |
| VEN25-11.03.16 | Lavabo in vetrochina | cad | 224,01–325,59 |
| VEN25-11.03.30 | Piatto doccia | cad | 157,02–264,27 |
| VEN25-11.03.02 | Cassetta di risciacquo da incasso | cad | 212,03 |
| VEN25-11.02.11 | Gruppo di erogazione monocomando | cad | 176,71–195,62 |
| VEN25-11.02.38 | Miscelatore termostatico da incasso (doccia) | cad | 354,26 |
| VEN25-11.02.03 | Set doccia completo | cad | 117,53 |
| VEN25-01.14.04 | Pavimento e rivestimento in gres (stessa voce dei pavimenti) | m² | 49,60–92,02 |

**Impianti** (elettrico e idrico; il riscaldamento ha voci da centrale termica poco adatte a un alloggio)
| Codice | Voce | u.m. | € |
|---|---|---|---|
| VEN25-10.01.44 | Punto elettrico in esecuzione incassata IP40 (21 varianti) | cad | 49,15–197,95 |
| VEN25-10.01.45 | Punto elettrico incassato IP40, altre varianti | cad | 22,62–123,24 |
| VEN25-10.01.56 | Centralino da incasso in materiale isolante | cad | 83,48–363,62 |
| VEN25-10.01.13 | Interruttore differenziale puro classe AC | cad | 82,34–601,28 |
| VEN25-11.02.01 | Coppia di prese acqua 1/2" | cad | 50,73 |
| VEN25-11.02.09 | Collettore di distribuzione | cad | 53,53–69,28 |
| VEN25-12.04.48 | Tubazioni multistrato | m | 5,92–47,60 |
| VEN25-11.03.33 | Scarico | m | 8,29–27,83 |

**Cappotto / facciata**
| Codice | Voce | u.m. | € |
|---|---|---|---|
| VEN25-01CAM.04.03 | Cappotto in EPS (polistirene espanso sinterizzato), CAM | m² | 80,40–149,60 |
| VEN25-01CAM.04.06 | Cappotto in lana di roccia, CAM | m² | 87,82–129,59 |
| VEN25-01CAM.04.09 | Profili di finitura | m | 12,97–26,93 |
| VEN25-01.18.20 | Intonaco fino di calce per esterni | m² | 4,67 |

Ponteggi: capitolo VEN25-21 «Opere per la sicurezza» e VEN25-AT.03 (noli). Vanno inclusi nel cappotto; voce da scegliere. [P]

**[!] Cappotto in condominio:** per un appartamento il cappotto è un lavoro sulle parti comuni, deciso dall'assemblea e ripartito per millesimi. Non si somma per m² dell'alloggio. Proposta: renderlo disponibile solo per case indipendenti/villette, oppure toglierlo dall'elenco.

### 2.2 [P] Passo mancante prima della S2

Per ogni lavoro spuntato servono quantità tipo per m² di alloggio, per esempio: pareti e soffitti ≈ k × m² pavimento; un bagno «a corpo» = n sanitari + m² di rivestimento; impianto elettrico = n punti per m². **Questi coefficienti non sono nel Prezzario.** Le strade possibili:
- li indica un tecnico (geometra o ingegnere) e diventano una fonte citabile;
- oppure li dichiara Muse come ipotesi, con nome e data in FONTI.md.
Finché non ci sono, il motore non può produrre la forchetta «costo lavori».

---

## 3. Detrazione ristrutturazioni (bonus casa)

### 3.1 [V] Regola per spese sostenute nel 2026

- **Norma:** art. 16, c. 1, D.L. 63/2013, nel testo modificato dalla **L. 30 dicembre 2025, n. 199, art. 1, c. 22, lett. b)** (Legge di bilancio 2026), GU n. 301 del 30/12/2025, S.O. n. 42. Testo coordinato: GU n. 16 del 21/01/2026, S.O. n. 2.
  Normattiva: `https://www.normattiva.it/atto/caricaDettaglioAtto?atto.codiceRedazionale=25G00212&atto.dataPubblicazioneGazzetta=2025-12-30&tipoDettaglio=originario`
  GU testo coordinato: `https://www.gazzettaufficiale.it/eli/gu/2026/01/21/16/so/2/sg/pdf`
- Testo vigente: detrazione «pari al 36 per cento delle spese sostenute negli anni 2025 e 2026 […] fino a un ammontare complessivo delle stesse non superiore a 96.000 euro per unità immobiliare», «elevata al 50 per cento delle spese sostenute negli anni 2025 e 2026 […] nel caso in cui le medesime spese siano sostenute dai titolari del diritto di proprietà o di un diritto reale di godimento per interventi sull'unità immobiliare adibita ad abitazione principale».
- Conferma: scheda AdE `https://www.agenziaentrate.gov.it/portale/in-cosa-consiste-ristrutturazioni-edilizie-2025`.
- **10 quote annuali** di pari importo (art. 16-bis TUIR, richiamato dall'art. 16 D.L. 63/2013).
- Esclusa la sostituzione dell'impianto di riscaldamento con caldaie uniche a combustibili fossili.
- **Esito: le cifre della specifica (50% / 36% / 96.000 € / 10 rate) coincidono con il testo definitivo in GU per le spese 2026.**

### 3.2 [!] Le spese del 2027

Oggi è il 27/12/2026: chi usa la pagina farà quasi sempre i lavori nel 2027.
- **Legge vigente oggi** per le spese 2027: 36% abitazione principale, **30%** altri immobili, tetto 96.000 €.
- **Legge di bilancio 2027 (A.C. 3174-bis-A):** proroga al 2027 del 50% / 36%, tetto 96.000 €, 10 quote, con la norma ricollocata nel nuovo TUIR (art. 360-quater D.Lgs. 117/2026). Approvata dalla Camera il 22/12/2026 e in via definitiva dal Senato il 29/12/2026 (art. 1, c. 19 del testo approvato).
- **Aggiornamento 30/12/2026:** la pagina usa per il 2027 le aliquote della legge di bilancio 2027: 50% abitazione principale, 36% altri casi, tetto 96.000 €, 10 rate. Fonti: MEF, «Principali misure della manovra 2027» (`https://www.mef.gov.it/focus/Principali-misure-della-manovra-2027/`); dossier Camera A.C. 3174-bis-A/R (`https://documenti.camera.it/leg19/dossier/Pdf/ID0016fvol1.pdf`). Alla data dell'aggiornamento la legge è approvata ma non ancora pubblicata in Gazzetta Ufficiale: da annotare qui il numero di GU appena disponibile.
  Dossier Camera: `https://documenti.camera.it/leg19/dossier/Pdf/VQ3174_1.pdf`; MEF: `https://www.mef.gov.it/focus/Principali-misure-della-manovra-2027/`.
- Proposta: la pagina usa le aliquote dell'**anno dei lavori**, con un campo dati per anno (2026: 50/36 [V]; 2027: da aggiornare alla pubblicazione in GU). Fino alla pubblicazione non si pubblica (S4) con aliquote 2027 non vigenti.

### 3.3 [V] Nuovo TUIR

D.Lgs. 19 giugno 2026, n. 117 (GU n. 152 del 03/07/2026, S.O. n. 26): in vigore dal 4/7/2026, **si applica dal 1° gennaio 2027** (art. 377). Non cambia la regola per le spese 2026. Fonte: `https://www.gazzettaufficiale.it/eli/id/2026/07/03/26G00131/SG`.

### 3.4 [!] Il venditore e la detrazione

Agenzia delle Entrate (`https://www.agenziaentrate.gov.it/portale/quando-si-trasferisce-la-detrazione`, art. 16-bis c. 8 TUIR): se l'immobile è venduto prima della fine dei 10 anni, **le rate non usate passano all'acquirente persona fisica, salvo diverso accordo nel rogito** (o in una scrittura autenticata successiva che attesti l'accordo già esistente al rogito).

È il caso tipico di questa pagina: chi ristruttura per vendere fruisce di poche rate, una o due. Le restanti passano all'acquirente, a meno che il rogito non le riservi al venditore. Il «costo lavori a regime al netto della detrazione piena» vale quindi per il venditore solo se tiene le rate nel rogito e ha capienza IRPEF per tutti i 10 anni. Proposta: dichiararlo in pagina e mostrare due righe, «se tieni la detrazione» e «se passa all'acquirente».

### 3.5 [!] Aliquota 50% e domanda dell'input 5

Il 50% spetta se la spesa è sostenuta dal proprietario o titolare di un diritto reale per interventi sull'unità **adibita ad abitazione principale**. La specifica chiede «È la casa in cui vivi o che comprerai per viverci?». Il secondo caso, chi compra per viverci, riguarda un acquirente, non il venditore che fa i lavori prima di vendere. Per un venditore che non ci abita l'aliquota è il 36%. La domanda va riformulata in S3; non cambia i dati.

---

## 4. Riepilogo delle decisioni richieste a Muse/Marco prima della S2

1. Stato «da ristrutturare» fuori da B4/C1: opzione a, b o c (§1.4.1).
2. Corrispondenza dei tre stati con quelli OMI (§1.4.2); zone R e D4 dentro o fuori (§1.4.3-4).
3. Nomi d'uso delle zone (§1.3).
4. Prezzario 2025 come da specifica o 2026 vigente (§2.0.1).
5. IVA aggiunta o no, e con quale aliquota (§2.0.2).
6. Coefficienti di quantità per ogni lavoro: chi li fornisce (§2.2).
7. Cappotto solo per case indipendenti, o tolto dall'elenco (§2.1).
8. Aliquote per anno dei lavori, e trattamento del 2027 (§3.2).
9. Doppia riga per la detrazione: venditore che la tiene o la passa all'acquirente (§3.4).

---

## 5. Decisioni del 27/12/2026 (Muse, vagliate da Marco) e loro applicazione nella S2

Le decisioni sostituiscono le proposte delle sezioni 1–4 dove sono in conflitto.

1. **«Da ristrutturare» fuori da B4 e C1: stima derivata.** Rapporto Scadente/Normale = media dei rapporti di B4 e C1 (OMI 1-2026), separata per minimo e massimo, arrotondata a 4 decimali:
   - minimo: (740/1500 + 610/1300) / 2 = (0,493333 + 0,469231) / 2 = **0,4813**
   - massimo: (890/2050 + 810/1550) / 2 = (0,434146 + 0,522581) / 2 = **0,4784**
   €/m² derivato = Normale della zona × rapporto, arrotondato al centesimo. In pagina va l'etichetta «stima derivata» con il rapporto scritto. In B4 e C1 si usa lo Scadente OMI diretto. R2 non ha né Normale né Scadente: resta non calcolabile.
2. **Quantità [P-MUSE]:** un bagno fino a 90 m² e due oltre; una cucina a corpo; impianto elettrico al m²; una finestra ogni 12 m², arrotondata per eccesso; pavimenti sull'85% della superficie; pareti da tinteggiare pari a 2,6 × la superficie; impianto termico a corpo.
3. **Prezzario 2026** (DGR 486/2026, in vigore dall'1/7/2026), file `fonti/prezzario/elenco-2026.ods`. Indice estratto in `fonti/prezzario/idx-2026.json`; un test confronta ogni prezzo di `src/dati.js` con l'indice.
4. **IVA 10%** sul subtotale dei lavori. La detrazione si calcola sulla spesa IVA compresa.
5. **Anno dei pagamenti:** 2026 → 50% abitazione principale, 36% altri casi; 2027 → 50% / 36% (legge di bilancio 2027, aggiornamento del 30/12/2026, §3.2).
6. **Due scenari:** «se resti proprietario», con detrazione piena in 10 rate; «se vendi dopo i lavori», con detrazione del venditore pari a zero e la nota sulle rate che passano all'acquirente.
7. **Nomi d'uso** delle zone come al §1.3.
8. **Cappotto** nell'elenco, con l'avvertenza sul condominio.
9. **Domanda:** «È la casa in cui vivi?» sì/no.

### 5.1 [P-CLI] Composizione dei lavori «a corpo» e coefficienti mancanti — da confermare

Le decisioni fissano le unità di misura ma non la composizione dei corpi. Queste sono le mie proposte, tutte in `src/dati.js` (`LAVORI`) e correggibili lì:

| Lavoro | Composizione proposta |
|---|---|
| Bagno (per bagno) | smontaggio di 4 sanitari; demolizione di 20 m² di rivestimento e 5 m² di pavimento con massetto; 5 m² di massetto; 25 m² di gres (pavimento e pareti, stessa voce 01.14.04); vaso, bidet, lavabo, piatto doccia; cassetta a incasso; 2 monocomando; miscelatore termostatico; set doccia; 4 coppie di prese acqua; 8 m di scarichi |
| Cucina | 6 m² di rivestimento (demolizione e gres); 1 coppia di prese acqua; 3 m di scarico; 6 punti presa. **Senza arredo né elettrodomestici** |
| Impianto elettrico | 0,5 punti per m²; un centralino; due differenziali |
| Impianto termico | pompa di calore aria/acqua 5–8 kW; radiatori in alluminio, 0,1 kW per m²; una valvola termostatica ogni 10 m². Scelta la pompa di calore perché la sostituzione con caldaia unica a combustibile fossile è esclusa dalla detrazione |
| Serramenti | 1,8 m² per finestra; demolizione e finestra PVC (min: 2 ante Uw ≤ 1,67; max: 1 anta Uw ≤ 1,30) |
| Pavimenti | demolizione con massetto, massetto nuovo, gres |
| Tinteggiatura | min: due mani; max: quattro mani |
| Cappotto | facciata = 1,0 × superficie (**coefficiente non dato da Muse**); EPS CAM varianti a–g; ponteggio a telaio per un mese |

Non conteggiati, perché non hanno una quantità documentabile: discarica e trasporti, assistenze murarie, pratiche edilizie e tecnico, sovrapposizioni (il pavimento del bagno rientra anche nell'85% dei pavimenti). In pagina va detto che il costo è sottostimato di queste voci.

### 5.2 Convenzione delle forchette — da confermare

- Prezzi: Oggi e Dopo con il minimo appaiato al minimo e il massimo al massimo (stessa posizione nella forchetta OMI).
- Costo «basso» = prezzi unitari massimi, costo «alto» = prezzi minimi.
- Guadagno basso = (Dopo min − Oggi min) − costo netto massimo; guadagno alto = (Dopo max − Oggi max) − costo netto minimo.
- **Nota:** dove la forchetta Normale è più larga di quella Ottimo, l'incremento «basso» supera l'«alto»: in D1, 27.500 contro 20.000 nel caso c. Le etichette indicano la posizione nella forchetta, non l'ordine dei valori. Alternativa: mostrare il minimo e il massimo dei due valori.

### 5.3 Conferme di Muse del 27/12/2026 (dopo la S2) — applicate

1. Composizioni a corpo del §5.1 approvate come ipotesi dichiarate. La pagina elenca, nella sezione Ipotesi, che cosa comprende ogni lavoro spuntato.
2. Cappotto: quando è spuntato compare il campo «Metri quadri di facciata», con valore proposto 1,2 × superficie, modificabile e dichiarato come ipotesi. Senza quel dato il motore si ferma con un errore: la superficie della casa non viene mai usata in silenzio.
3. Impianto termico a pompa di calore confermato.
4. Riga «Costi accessori e imprevisti» = 10% del costo lavori (imponibile, prima dell'IVA); l'IVA si applica a lavori più accessori. In pagina c'è l'elenco di ciò che resta fuori.
5. Forchette solo «minimo» e «massimo»: aumento minimo e massimo = la minore e la maggiore delle due differenze (Ottimo min − Oggi min, Ottimo max − Oggi max). Guadagno minimo = aumento minimo − costo netto massimo; guadagno massimo = aumento massimo − costo netto minimo. Un test lo verifica su tutte le zone, gli stati, sei superfici e i due scenari.

Effetto sul caso c: con la nuova regola D1 a 50 m² non è più negativo per tutta la forchetta («resti proprietario», massimo +76,88 €). Il caso c è stato ricostruito su D1, 40 m², non abitazione principale, pagamenti 2027 (CASI-S2.md).

---

## 6. S2 rifatta (27/12/2026): regola OMI corretta, plusvalenza, avvisi

### 6.1 Correzione di metodo sullo stato OMI (Marco, verificata da Muse)

Lo stato conservativo OMI è un giudizio complessivo sull'unità; «ottimo» vale per immobili nuovi o integralmente ristrutturati. Un singolo intervento non cambia stato: sposta il valore dentro la forchetta dello stato attuale. Sostituisce il §5.2 e lo «stato di arrivo ottimo» del §1.4.6.

- **Pesi di copertura [P-MUSE, da validare]:** bagno 15, cucina 15, impianto elettrico 15, impianto termico 15, serramenti 15, pavimenti 10, cappotto 10, tinteggiatura 5. Totale 100.
- **€/m² dopo i lavori** = oggi + copertura × (stato superiore − oggi), separatamente per minimo e massimo, al centesimo. Stato superiore: scadente → normale, normale → ottimo.
- **Cambio di stato (decisione Muse, 27/12/2026, sostituisce la regola 3):** sotto 80 di copertura resta l'interpolazione. Con copertura ≥ 80 il salto è di un solo stato (scadente → normale; normale → ottimo). Con copertura ≥ 80 e tutti e cinque i lavori (impianto elettrico, impianto termico, bagno, cucina, serramenti) la ristrutturazione è integrale e il prezzo dopo è la forchetta «ottimo», anche partendo da scadente.
- **Testo in pagina:** «Un solo intervento non cambia la classe dell’immobile: alza il valore dentro la sua fascia. La fascia superiore si raggiunge con una ristrutturazione completa».
- **Punto chiuso (27/12/2026):** «ottimo» vale per nuovo e integralmente ristrutturato (definizione dell'Agenzia). Caso b (copertura 100, tutti i lavori): prezzo dopo 216.000 – 296.000 € (B4 ottimo 2.700 – 3.700 €/m² × 80); b-bis: 513.000 – 703.000 €. Ricalcolo di Muse sugli altri casi: tutti al centesimo, S2 chiusa sul motore.

### 6.2 [V] Plusvalenza — verificata sulle fonti

- **Art. 67 c. 1 lett. b) TUIR:** sono tassate le plusvalenze da cessione di immobili acquistati o costruiti da non più di cinque anni. Sono esclusi gli immobili ricevuti in successione e quelli adibiti ad abitazione principale del cedente o dei familiari per la maggior parte del periodo tra acquisto e cessione. Testo riportato in AdE, risposta n. 122/2025: `https://www.agenziaentrate.gov.it/portale/documents/20143/8902784/Risposta+n.+122_2025/0ce3af55-2f9a-be45-18b8-9b6ad8d239bc`.
- **Art. 68 c. 1 TUIR:** plusvalenza = corrispettivo − (prezzo d'acquisto + ogni altro costo inerente). Il costo dei lavori documentato entra nella base.
- **Imposta sostitutiva del 26%** su richiesta al notaio (art. 1 c. 496 L. 266/2005); fonte AdE nello stesso documento. Alternativa: IRPEF ordinaria, dichiarata in nota.
- **Superbonus, art. 67 c. 1 lett. b-bis TUIR** (introdotta dalla L. 213/2023): plusvalenza per le cessioni entro 10 anni dalla fine dei lavori Superbonus, con regole speciali sui costi. Fonte: AdE, risposta n. 122/2025. In pagina solo avviso.
- **Esenzione «abitazione principale per la maggior parte del periodo»:** il motore usa la risposta a «È la casa in cui vivi?» come approssimazione, e la pagina lo dichiara. Una casa abitata solo di recente può non soddisfare il requisito.
- **Casi limite non trattati, da dichiarare in pagina:** per le case ricevute in donazione il periodo dei 5 anni parte dall'acquisto del donante; le case ereditate sono esenti.
- **Dal 1° gennaio 2027** gli stessi articoli vengono rinumerati nel nuovo TUIR (D.Lgs. 117/2026). Da ricontrollare quando quel testo si applica.
- **Formula del motore:** imposta = 26% × max(0, prezzo − (acquisto + costi d'acquisto + costo lavori IVA compresa)); il costo lavori vale zero nella vendita «com'è».
- **Guadagno se vendi:** (prezzo dopo − imposta dopo − costo lavori) − (prezzo oggi − imposta oggi). Si calcola sulle quattro combinazioni (prezzi minimi o massimi appaiati, costo minimo o massimo); minimo e massimo sono la minore e la maggiore.

### 6.3 [V] Avviso prima casa — verificato, con una precisazione

- **Nota II-bis, c. 4, art. 1 Tariffa parte I, D.P.R. 131/1986:** chi vende entro 5 anni senza riacquistare entro **un anno** un'altra abitazione principale decade dall'agevolazione: paga la differenza d'imposta, la sanzione del 30% e gli interessi.
- **Precisazione:** la L. 207/2024 (bilancio 2025) ha portato a **due anni** solo il termine del c. 4-bis, cioè la vendita della casa già posseduta dopo un nuovo acquisto agevolato. L'Agenzia ha escluso che valga anche per il riacquisto del c. 4, con una risposta a interpello del 2025. Il testo «entro un anno» di Muse è quindi corretto. Scheda AdE: `https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/scheda-acquisto-prima-casa/acquisto-prima-casa-a-chi-interessa`.
- **In pagina:** solo l'avviso, senza calcolo; in forma condizionale con «non so».

### 6.4 Esito sui casi richiesti

- **Caso c:** con la nuova regola, i lavori completi in D1 portano al cambio pieno e lo scenario «resti proprietario» non resta negativo. Su dati reali, il guadagno è negativo per tutta la forchetta in entrambi gli scenari solo con lavori pesanti senza bagno né cucina: D1, 80 m², non abitazione principale, 2027.
- **Caso e:** acquisto a 180.000 € con vendita «com'è» a 130.000 – 155.000 €: il prezzo di vendita è sotto l'acquisto e la plusvalenza è zero in entrambe le vendite. Calcolata, non forzata. Aggiunto il caso e-bis (acquisto 120.000 € + 6.000 € di costi), dove l'imposta compare in entrambe le vendite e il costo lavori la riduce.
