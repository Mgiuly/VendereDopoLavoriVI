# Progetto 6 — «Vendere ora o dopo i lavori?»

Specifica per la CLI Perplexity, scritta da Muse il 27 dicembre 2026.
Cartella di lavoro: `06-vendere-dopo-lavori`, nuova e separata.
Repository previsto: `Mgiuly/VendereDopoLavoriVI` (pubblico).
Lingua: solo italiano. Design: DESIGN-COMUNE.md v2 del pacchetto.

## A chi serve e cosa risponde

Al proprietario di una casa da ristrutturare o datata che deve decidere se
venderla com'è o dopo i lavori. Risponde in una schermata: quanto vale oggi,
quanto varrebbe dopo i lavori, quanto costano i lavori al netto delle
detrazioni, e qual è il guadagno netto dei lavori (che può anche essere
negativo: la pagina lo mostra senza ammorbidirlo).

## Input (circa 5, nessuno tecnico)

1. Zona di Vicenza: elenco delle zone OMI cittadine con nomi comprensibili
   (la corrispondenza zona OMI → nome d'uso va costruita e documentata in
   FONTI.md; niente codici tecnici in interfaccia).
2. Metri quadri commerciali (numero).
3. Stato attuale: a scelta tra «da ristrutturare», «da aggiornare»,
   «in ordine» (mappati sugli stati OMI in FONTI.md).
4. Lavori previsti: spunte da un elenco piano (bagno, cucina, impianti,
   serramenti, pavimenti, tinteggiatura completa, cappotto/facciata).
5. «È la casa in cui vivi o che comprerai per viverci?» sì/no: decide
   l'aliquota di detrazione (50% abitazione principale, 36% altri casi,
   regole 2026).

## Calcolo

- Prezzo oggi = quotazione OMI vendita della zona per lo stato attuale
  (forchetta min–max per m²) × m².
- Prezzo dopo i lavori = quotazione OMI della stessa zona per lo stato
  «ottimo» (o per lo stato raggiungibile dichiarato) × m².
- Costo lavori = somma delle voci spuntate, ciascuna con forchetta €/m² o a
  corpo da fonte documentata (Prezzario Regione Veneto 2025 come riferimento
  primario; forchette dichiarate, mai un numero unico secco).
- Detrazione = aliquota (50/36%) sul costo lavori entro il tetto di 96.000 €
  di spesa, recuperata in 10 rate annuali: la pagina dichiara che il recupero
  è spalmato in 10 anni e richiede capienza fiscale, e mostra anche il costo
  lavori «a regime» al netto della detrazione piena.
- Guadagno netto dei lavori = (prezzo dopo − prezzo oggi) − costo lavori
  netto detrazione. Esito mostrato come forchetta, coerente con le forchette
  in ingresso.
- Avvertenze obbligatorie in pagina: stime su forchette OMI e di cantiere,
  non una valutazione dell'immobile; i tempi di cantiere e di vendita non
  sono conteggiati nel numero; per i lavori veri serve un computo di un
  tecnico; la detrazione segue le regole dell'anno dei lavori.

## Dati da verificare alla fonte (sosta S1)

- Quotazioni OMI Vicenza città, ultimo semestre disponibile, vendita per
  zona e per stato conservativo (fonte primaria: banca dati OMI / Geopoi
  Agenzia delle Entrate). Ogni valore con semestre dichiarato.
- Prezzario Regione del Veneto 2025 (DGR 571/2025) per le voci di cantiere
  usate, o forchette motivate da voci del Prezzario.
- Detrazioni ristrutturazione 2026: aliquote 50% abitazione principale e
  36% altri immobili, tetto 96.000 €, 10 rate (Legge di bilancio 2026,
  L. 199/2025; scheda Agenzia delle Entrate). Verificare il testo definitivo
  in Gazzetta Ufficiale; se diverso, vale quello.

## Struttura e soste

- FONTI.md; src/dati.js (ogni valore con fonte e data); src/calcolo.js
  (funzioni pure); src/pagina.html con lo stile comune; build.mjs; test in
  Node; README.md; PIANO-CREDITI.md.
- S1 Dati (STOP): FONTI.md con tabelle OMI per zona/stato, voci di costo e
  regole di detrazione; Muse riscontra a campione le zone su Geopoi.
- S2 Motore (STOP): casi di prova calcolati a mano da Muse prima della
  costruzione (li fornisce lui alla consegna della S1): stessa casa in due
  zone diverse, guadagno positivo e caso con guadagno negativo, tetto di
  spesa 96.000 € superato.
- S3 Interfaccia: stile e componenti dei progetti precedenti, controllo a
  schermo, dentro l'iframe e in stampa.
- S4 Pubblicazione solo dopo OK esplicito di Marco; indirizzo GitHack con
  hash completo verificato da Muse.

## Aggiornamento delle quotazioni (procedura permanente)

Le quotazioni OMI escono ogni semestre. L'aggiornamento è progettato così:

1. Le quotazioni stanno SOLO in `src/dati.js`, ciascuna con zona, stato,
   semestre e fonte: nessun valore OMI è scritto nel codice o nella pagina.
2. La cartella contiene `tools/aggiorna-omi.mjs`: dato il file delle
   quotazioni del nuovo semestre per il comune di Vicenza (scaricato dalla
   banca dati OMI dell'Agenzia delle Entrate), rigenera `src/dati.js`
   conservando la corrispondenza zona → nome d'uso e segnalando ogni zona
   mancante, aggiunta o con variazione oltre il 30%.
3. Flusso a ogni semestre: la CLI esegue l'aggiornamento e riesegue tutta la
   suite; Muse riscontra a campione almeno tre zone su Geopoi; Marco dà
   l'OK; nuovo commit, nuovo indirizzo GitHack, aggiornamento dello src
   dell'iframe nella pagina del sito e del Registro URL.
4. La pagina mostra sempre «Quotazioni OMI [semestre/anno]» accanto ai
   risultati: se il semestre in pagina non è l'ultimo pubblicato, si sa a
   colpo d'occhio che va aggiornata.
5. La stessa procedura e le stesse date di scadenza semestrali vanno
   registrate nel Registro di manutenzione delle utility.

## Regole

- Nessun dato inventato: ogni numero o ha una fonte in FONTI.md o non entra.
- La pagina non dice «ti conviene»: mostra i numeri e le ipotesi.
- Lessico: mai «gratuita»; la provvigione non è oggetto di questa utility.
