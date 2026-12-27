// Casi di prova della S2 rifatta (regola OMI corretta e plusvalenza, 27/12/2026).
const TUTTI = ['bagno', 'cucina', 'impianti', 'termici', 'serramenti', 'pavimenti', 'tinteggiatura', 'cappotto'];
export const CASI = {
  a: { titolo: 'C1, 100 m², da aggiornare, bagno + serramenti (copertura 30), abitazione principale, 2026',
    input: { zona: 'C1', m2: 100, stato: 'da aggiornare', lavori: ['bagno', 'serramenti'], principale: true, anno: 2026 } },
  b: { titolo: 'B4, 80 m², da ristrutturare (Scadente OMI diretto), lavori completi (ristrutturazione integrale → ottimo), facciata 96 m², abitazione principale, 2026',
    input: { zona: 'B4', m2: 80, stato: 'da ristrutturare', lavori: TUTTI, principale: true, anno: 2026, facciata: 96 } },
  'b-bis': { titolo: 'B4, 190 m², da ristrutturare, lavori completi, facciata 228 m², abitazione principale, 2026 (spesa sopra il tetto)',
    input: { zona: 'B4', m2: 190, stato: 'da ristrutturare', lavori: TUTTI, principale: true, anno: 2026, facciata: 228 } },
  c: { titolo: 'D1, 80 m², da aggiornare, lavori pesanti senza bagno né cucina (impianti, termico, serramenti, pavimenti, cappotto: copertura 65), facciata 96 m², non abitazione principale, 2027, comprata da più di 5 anni',
    input: { zona: 'D1', m2: 80, stato: 'da aggiornare', lavori: ['impianti', 'termici', 'serramenti', 'pavimenti', 'cappotto'], principale: false, anno: 2027, facciata: 96, fisco: { entro5: false } } },
  d: { titolo: 'C1, 100 m², da aggiornare, solo bagno (copertura 15), abitazione principale, 2026',
    input: { zona: 'C1', m2: 100, stato: 'da aggiornare', lavori: ['bagno'], principale: true, anno: 2026 } },
  e: { titolo: 'C1, 100 m², da aggiornare, bagno + serramenti, comprata 3 anni fa a 180.000 €, non abitazione principale, 2026',
    input: { zona: 'C1', m2: 100, stato: 'da aggiornare', lavori: ['bagno', 'serramenti'], principale: false, anno: 2026,
      fisco: { entro5: true, prezzoAcquisto: 180000, costiAcquisto: 0, primaCasa: 'no', superbonus: false } } },
  'e-bis': { titolo: 'Come e, ma acquisto a 120.000 € e 6.000 € di costi d’acquisto (caso aggiunto dalla CLI per avere una plusvalenza diversa da zero)',
    input: { zona: 'C1', m2: 100, stato: 'da aggiornare', lavori: ['bagno', 'serramenti'], principale: false, anno: 2026,
      fisco: { entro5: true, prezzoAcquisto: 120000, costiAcquisto: 6000, primaCasa: 'no', superbonus: false } } },
  f: { titolo: 'Come e, ma comprata da più di 5 anni: plusvalenza zero',
    input: { zona: 'C1', m2: 100, stato: 'da aggiornare', lavori: ['bagno', 'serramenti'], principale: false, anno: 2026, fisco: { entro5: false } } },
};
