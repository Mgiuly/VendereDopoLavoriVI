// src/calcolo.js — funzioni pure. Nessun valore numerico di fonte è scritto qui: tutto arriva da dati.js.
//
// Convenzioni di arrotondamento (per il ricalcolo a mano):
//  - ogni riga di lavoro: quantità × prezzo unitario, arrotondata al centesimo;
//  - quantità: m² × coefficiente senza arrotondamento (salvo ceil dove dichiarato);
//  - IVA: sul subtotale, arrotondata al centesimo;
//  - €/m² derivati (Scadente stimato): Normale × rapporto, arrotondati al centesimo;
//  - prezzi: €/m² × m², arrotondati al centesimo;
//  - detrazione: min(spesa IVA compresa, tetto) × aliquota, arrotondata al centesimo.
//  - costi accessori e imprevisti: % sull'imponibile dei lavori, arrotondata al centesimo; IVA su lavori + accessori.
// Valore dopo i lavori (correzione del 27/12/2026): copertura = somma dei pesi dei lavori; €/m² dopo =
//   oggi + copertura × (stato superiore − oggi), separatamente per min e max, arrotondato al centesimo;
//   copertura ≥ 80: forchetta dello stato superiore; con i cinque lavori integrali: forchetta «ottimo».
// Vendita: guadagno = (prezzo dopo − imposta plusvalenza dopo − costo lavori) − (prezzo oggi − imposta plusvalenza oggi),
//   calcolato sulle 4 combinazioni (prezzo min/max appaiati × costo min/max); minimo e massimo sono la minore e la maggiore.
// Forchette (decisione Muse 27/12/2026): solo «minimo» e «massimo».
//  - aumento di valore: le due differenze Ottimo min − Oggi min e Ottimo max − Oggi max; minimo = la minore, massimo = la maggiore;
//  - guadagno minimo = aumento minimo − costo netto massimo; guadagno massimo = aumento massimo − costo netto minimo.

// Arrotondamento al centesimo, metà per eccesso in valore assoluto (come il calcolo a mano).
// toFixed(6) toglie l'errore di rappresentazione binaria (es. 5028,025 × 100 = 502802,49999…).
const c2 = (x) => { const s = x < 0 ? -1 : 1; const v = Math.round(Number((Math.abs(x) * 100).toFixed(6))) / 100; return v === 0 ? 0 : s * v; };

export function numeroBagni(m2) { return m2 <= 90 ? 1 : 2; }
export function numeroFinestre(m2) { return Math.ceil(m2 / 12); }

export function quantita(q, m2, facciata) {
  switch (q.tipo) {
    case 'fisso': return q.n;
    case 'perBagno': return q.n * numeroBagni(m2);
    case 'perM2': return q.k * m2;
    case 'perM2Ceil': return Math.ceil(q.k * m2);
    case 'finestre': return numeroFinestre(m2) * q.m2;
    case 'facciata':
      if (!(facciata > 0)) throw new Error('cappotto: servono i metri quadri di facciata');
      return facciata;
    default: throw new Error(`quantità sconosciuta: ${q.tipo}`);
  }
}

export function quotazione(omi, zona, stato, derivato) {
  const z = omi.zone[zona];
  if (!z) throw new Error(`zona OMI sconosciuta: ${zona}`);
  if (z.valori[stato]) return { min: z.valori[stato][0], max: z.valori[stato][1], derivata: false };
  if (stato === 'scadente' && z.valori.normale) {
    const [nMin, nMax] = z.valori.normale;
    return { min: c2(nMin * derivato.rapportoMin), max: c2(nMax * derivato.rapportoMax), derivata: true,
      passaggio: `Normale ${nMin}–${nMax} × rapporto ${derivato.rapportoMin}/${derivato.rapportoMax}` };
  }
  return null; // zona senza quotazione per lo stato richiesto: il motore non inventa
}

export function costoLavori(elenco, m2, D, facciata) {
  const dettaglio = [];
  let subMin = 0; let subMax = 0;
  for (const chiave of elenco) {
    const lav = D.LAVORI[chiave];
    if (!lav) throw new Error(`lavoro sconosciuto: ${chiave}`);
    const righe = lav.righe.map((r) => {
      const q = quantita(r.q, m2, facciata);
      const [cMin, cMax] = r.v;
      const pMin = D.VOCI[cMin][2]; const pMax = D.VOCI[cMax][2];
      return { codici: [cMin, cMax], descrizione: D.VOCI[cMin][0], nome: r.nome ?? null, um: D.VOCI[cMin][1], quantita: q,
        prezzo: [pMin, pMax], importo: [c2(q * pMin), c2(q * pMax)], ipotesi: r.ip ?? null };
    });
    const tot = [c2(righe.reduce((s, r) => s + r.importo[0], 0)), c2(righe.reduce((s, r) => s + r.importo[1], 0))];
    subMin = c2(subMin + tot[0]); subMax = c2(subMax + tot[1]);
    dettaglio.push({ lavoro: chiave, etichetta: lav.etichetta, regola: lav.regola, avvertenza: lav.avvertenza ?? null, righe, totale: tot });
  }
  const lavori = [subMin, subMax];
  const accessori = [c2(subMin * D.ACCESSORI.aliquota), c2(subMax * D.ACCESSORI.aliquota)];
  const imponibile = [c2(subMin + accessori[0]), c2(subMax + accessori[1])];
  const iva = [c2(imponibile[0] * D.IVA.aliquota), c2(imponibile[1] * D.IVA.aliquota)];
  return { dettaglio, lavori, accessori, imponibile, iva, totale: [c2(imponibile[0] + iva[0]), c2(imponibile[1] + iva[1])] };
}

export function detrazione(spesa, anno, principale, D) {
  const a = D.DETRAZIONE.aliquote[anno];
  if (!a) throw new Error(`anno di pagamento non previsto: ${anno}`);
  const aliquota = principale ? a.principale : a.altro;
  const base = Math.min(spesa, D.DETRAZIONE.tetto);
  const totale = c2(base * aliquota);
  return { aliquota, base, tettoSuperato: spesa > D.DETRAZIONE.tetto, totale, rata: c2(totale / D.DETRAZIONE.rate), nota: a.nota ?? null };
}

export function copertura(lavori, D) {
  const tot = lavori.reduce((a, k) => a + (D.PESI[k] ?? 0), 0);
  const cs = D.CAMBIO_STATO;
  const pieno = tot >= cs.soglia;
  const integrale = pieno && cs.integrale.every((k) => lavori.includes(k));
  return { punti: tot, quota: tot / 100, cambioPieno: pieno, integrale };
}

// Imposta sulla plusvalenza per un prezzo di vendita P e un costo lavori documentato c.
export function impostaPlus(P, c, plus, D) {
  if (plus.stato !== 'calcolata') return 0;
  const base = Math.max(0, P - (plus.prezzoAcquisto + plus.costiAcquisto + c));
  return c2(base * D.PLUSVALENZA.aliquota);
}

export function statoPlusvalenza(input, D) {
  const f = input.fisco ?? {};
  if (input.principale) return { stato: 'esente-principale' };
  if (f.entro5 !== true) return { stato: f.entro5 === false ? 'oltre-5-anni' : 'non-indicato' };
  if (f.superbonus) return { stato: 'superbonus' };
  if (!(f.prezzoAcquisto > 0)) return { stato: 'manca-prezzo' };
  return { stato: 'calcolata', prezzoAcquisto: f.prezzoAcquisto, costiAcquisto: f.costiAcquisto > 0 ? f.costiAcquisto : 0 };
}

export function avvisi(input, plus, D) {
  const f = input.fisco ?? {}; const a = [];
  if (plus.stato === 'manca-prezzo') a.push({ tipo: 'plusvalenza', testo: D.PLUSVALENZA.nonConteggiata });
  if (plus.stato === 'superbonus') a.push({ tipo: 'superbonus', testo: D.SUPERBONUS.testo });
  if (f.entro5 === true && (f.primaCasa === 'si' || f.primaCasa === 'nonso'))
    a.push({ tipo: 'prima-casa', condizionale: f.primaCasa === 'nonso', testo: D.PRIMA_CASA.testo });
  return a;
}

export function calcola(input, D) {
  const { zona, m2, stato, lavori, principale, anno, facciata } = input;
  if (!(m2 > 0)) throw new Error('metri quadri non validi');
  const statoOmi = D.STATI_SCHEDA[stato];
  if (!statoOmi) throw new Error(`stato sconosciuto: ${stato}`);
  const statoSup = D.STATO_SUPERIORE[statoOmi];
  const qOggi = quotazione(D.OMI, zona, statoOmi, D.SCADENTE_DERIVATO);
  const qSup = quotazione(D.OMI, zona, statoSup, D.SCADENTE_DERIVATO);
  if (!qOggi || !qSup) return { calcolabile: false, motivo: `La banca dati OMI non pubblica la quotazione necessaria per la zona ${zona}.` };

  const cop = copertura(lavori, D);
  // ristrutturazione integrale: forchetta «ottimo» anche partendo da scadente
  const statoDopo = cop.integrale ? 'ottimo' : statoSup;
  const qPieno = cop.cambioPieno ? quotazione(D.OMI, zona, statoDopo, D.SCADENTE_DERIVATO) : qSup;
  if (!qPieno) return { calcolabile: false, motivo: `La banca dati OMI non pubblica la quotazione necessaria per la zona ${zona}.` };
  // €/m² dopo i lavori: forchetta dello stato superiore se cambio pieno, altrimenti interpolazione per copertura
  const eDopo = cop.cambioPieno ? [qPieno.min, qPieno.max]
    : [c2(qOggi.min + cop.quota * (qSup.min - qOggi.min)), c2(qOggi.max + cop.quota * (qSup.max - qOggi.max))];
  const oggi = [c2(qOggi.min * m2), c2(qOggi.max * m2)];
  const dopo = [c2(eDopo[0] * m2), c2(eDopo[1] * m2)];
  const diff = [c2(dopo[0] - oggi[0]), c2(dopo[1] - oggi[1])];
  const aumento = { min: Math.min(...diff), max: Math.max(...diff), differenze: diff };
  const costo = costoLavori(lavori, m2, D, facciata);
  const costi = costo.totale; // [min, max]
  const dSuMax = detrazione(costi[1], anno, principale, D);
  const dSuMin = detrazione(costi[0], anno, principale, D);

  const proprietario = {
    detrazione: { suCostoMin: dSuMin.totale, suCostoMax: dSuMax.totale },
    costoNetto: { min: c2(costi[0] - dSuMin.totale), max: c2(costi[1] - dSuMax.totale) },
  };
  proprietario.guadagno = { min: c2(aumento.min - proprietario.costoNetto.max), max: c2(aumento.max - proprietario.costoNetto.min) };

  // Vendita: com'è contro dopo i lavori, con l'imposta sulla plusvalenza in entrambe.
  const plus = statoPlusvalenza(input, D);
  const impOggi = [impostaPlus(oggi[0], 0, plus, D), impostaPlus(oggi[1], 0, plus, D)];
  const combi = [];
  for (const k of [0, 1]) for (const j of [0, 1]) {
    const imp = impostaPlus(dopo[k], costi[j], plus, D);
    const netOggi = c2(oggi[k] - impOggi[k]);
    const netDopo = c2(dopo[k] - imp - costi[j]);
    combi.push({ prezzo: k ? 'max' : 'min', costo: j ? 'max' : 'min', impostaDopo: imp, nettoOggi: netOggi, nettoDopo: netDopo, guadagno: c2(netDopo - netOggi) });
  }
  const g = combi.map((x) => x.guadagno); const impD = combi.map((x) => x.impostaDopo);
  const vendita = {
    comE: { prezzo: oggi, imposta: impOggi, netto: [c2(oggi[0] - impOggi[0]), c2(oggi[1] - impOggi[1])] },
    dopo: { prezzo: dopo, imposta: { min: Math.min(...impD), max: Math.max(...impD) }, costo: costi },
    combinazioni: combi,
    detrazione: { suCostoMin: 0, suCostoMax: 0 },
    guadagno: { min: Math.min(...g), max: Math.max(...g) },
  };

  return {
    calcolabile: true,
    semestreOmi: D.OMI.etichetta,
    copertura: cop,
    quotazioni: { oggi: { statoOmi, ...qOggi }, superiore: { statoOmi: statoSup, ...qSup }, statoDopo: cop.cambioPieno ? statoDopo : null, dopoEuroM2: eDopo },
    prezzi: { oggi, dopo }, aumento, costo,
    detrazioneDettaglio: { suCostoMin: dSuMin, suCostoMax: dSuMax },
    plusvalenza: plus,
    avvisi: avvisi(input, plus, D),
    scenari: { proprietario, vendita },
  };
}
