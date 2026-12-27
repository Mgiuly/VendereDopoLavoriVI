// Scrive CASI-S2.md: tutti i passaggi intermedi dei casi di prova, per il ricalcolo a mano.
import fs from 'node:fs';
import * as D from '../src/dati.js';
import { calcola, numeroBagni, numeroFinestre } from '../src/calcolo.js';
import { CASI } from '../tests/casi.mjs';

const e = (x) => x.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: 'always' });
const q = (x) => x.toLocaleString('it-IT', { maximumFractionDigits: 4 });
const VERIFICA = fs.existsSync(new URL('../tests/verifica-a.md', import.meta.url)) ? fs.readFileSync(new URL('../tests/verifica-a.md', import.meta.url), 'utf8') : '';
const L = [];
L.push('# CASI-S2 — passaggi intermedi per il ricalcolo', '',
  `Generato da \`node tools/passaggi.mjs\` con OMI ${D.OMI.etichetta} e ${D.PREZZARIO.nome}. Importi in euro.`,
  'Arrotondamenti e convenzioni delle forchette: intestazione di `src/calcolo.js`. Forchette solo «minimo» e «massimo» (decisione Muse del 27/12/2026).', '', VERIFICA, '');
for (const [id, caso] of Object.entries(CASI)) {
  const r = calcola(caso.input, D); const m2 = caso.input.m2;
  L.push(`## Caso ${id}: ${caso.titolo}`, '');
  if (!r.calcolabile) { L.push(r.motivo, ''); continue; }
  const o = r.quotazioni.oggi; const d = r.quotazioni.superiore; const cp = r.copertura; const ed = r.quotazioni.dopoEuroM2;
  L.push('### 1. Prezzi', '',
    `- Copertura: ${caso.input.lavori.map((k) => `${k} ${D.PESI[k]}`).join(' + ')} = **${cp.punti}**; cambio di stato: **${cp.integrale ? 'integrale → ottimo' : cp.cambioPieno ? 'un solo stato' : 'no, interpolazione'}** (soglia ≥ ${D.CAMBIO_STATO.soglia}; «ottimo» solo con ${D.CAMBIO_STATO.integrale.join(', ')})`,
    `- Oggi, OMI ${o.statoOmi}${o.derivata ? ` (stima derivata: ${o.passaggio})` : ''}: ${e(o.min)}–${e(o.max)} €/m²; stato superiore ${d.statoOmi}: ${e(d.min)}–${e(d.max)} €/m²`,
    cp.cambioPieno ? `- €/m² dopo i lavori = forchetta ${d.statoOmi}: ${e(ed[0])} – ${e(ed[1])}`
      : `- €/m² dopo i lavori: min ${e(o.min)} + ${q(cp.quota)} × (${e(d.min)} − ${e(o.min)}) = ${e(ed[0])}; max ${e(o.max)} + ${q(cp.quota)} × (${e(d.max)} − ${e(o.max)}) = ${e(ed[1])}`,
    `- Prezzo oggi: ${e(o.min)}–${e(o.max)} × ${m2} = **${e(r.prezzi.oggi[0])} – ${e(r.prezzi.oggi[1])}**`,
    `- Prezzo dopo i lavori: ${e(ed[0])}–${e(ed[1])} × ${m2} = **${e(r.prezzi.dopo[0])} – ${e(r.prezzi.dopo[1])}**`,
    `- Aumento di valore: ${e(r.prezzi.dopo[0])} − ${e(r.prezzi.oggi[0])} = ${e(r.aumento.differenze[0])}; ${e(r.prezzi.dopo[1])} − ${e(r.prezzi.oggi[1])} = ${e(r.aumento.differenze[1])} → **minimo ${e(r.aumento.min)}, massimo ${e(r.aumento.max)}**`, '',
    `### 2. Costo lavori (bagni: ${numeroBagni(m2)}; finestre: ceil(${m2}/12) = ${numeroFinestre(m2)}${caso.input.facciata ? `; facciata: ${q(caso.input.facciata)} m²` : ''})`, '',
    '| Lavoro | Codice min / max | u.m. | Quantità | Prezzo min / max | Importo min | Importo max |', '|---|---|---|---|---|---|---|');
  for (const lav of r.costo.dettaglio) {
    for (const x of lav.righe) L.push(`| ${lav.etichetta} | ${x.codici[0] === x.codici[1] ? x.codici[0] : x.codici.join(' / ')} | ${x.um} | ${q(x.quantita)} | ${e(x.prezzo[0])} / ${e(x.prezzo[1])} | ${e(x.importo[0])} | ${e(x.importo[1])} |`);
    L.push(`| **${lav.etichetta} — totale** | | | | | **${e(lav.totale[0])}** | **${e(lav.totale[1])}** |`);
  }
  const c = r.costo;
  L.push('', `- Lavori: ${e(c.lavori[0])} – ${e(c.lavori[1])}`,
    `- ${D.ACCESSORI.etichetta} ${D.ACCESSORI.aliquota * 100}%: ${e(c.accessori[0])} – ${e(c.accessori[1])}`,
    `- Imponibile: ${e(c.imponibile[0])} – ${e(c.imponibile[1])}`,
    `- IVA ${D.IVA.aliquota * 100}%: ${e(c.iva[0])} – ${e(c.iva[1])}`,
    `- **Costo lavori IVA compresa: minimo ${e(c.totale[0])}, massimo ${e(c.totale[1])}**`, '');
  const dm = r.detrazioneDettaglio.suCostoMin; const dM = r.detrazioneDettaglio.suCostoMax;
  L.push('### 3. Detrazione (solo scenario «resti proprietario»)', '',
    `- Aliquota ${caso.input.anno}, ${caso.input.principale ? 'abitazione principale' : 'altro immobile'}: ${q(dm.aliquota * 100)}%${dm.nota ? ` (${dm.nota})` : ''}`,
    `- Su costo minimo ${e(c.totale[0])}: base ${e(dm.base)}${dm.tettoSuperato ? ' — **tetto superato**' : ''} × ${q(dm.aliquota)} = **${e(dm.totale)}** (10 rate da ${e(dm.rata)})`,
    `- Su costo massimo ${e(c.totale[1])}: base ${e(dM.base)}${dM.tettoSuperato ? ' — **tetto superato**' : ''} × ${q(dM.aliquota)} = **${e(dM.totale)}** (10 rate da ${e(dM.rata)})`, '');
  const P = r.scenari.proprietario; const V = r.scenari.vendita; const pl = r.plusvalenza;
  L.push('### 4. Plusvalenza', '');
  if (pl.stato === 'calcolata') {
    const base = pl.prezzoAcquisto + pl.costiAcquisto;
    L.push(`- Applicabile: acquisto entro 5 anni, non abitazione principale. Base = prezzo d’acquisto ${e(pl.prezzoAcquisto)} + costi d’acquisto ${e(pl.costiAcquisto)} = ${e(base)}; imposta ${q(D.PLUSVALENZA.aliquota * 100)}%`,
      `- Vendi com’è, prezzo min: max(0; ${e(r.prezzi.oggi[0])} − ${e(base)}) × 0,26 = **${e(V.comE.imposta[0])}**; prezzo max: max(0; ${e(r.prezzi.oggi[1])} − ${e(base)}) × 0,26 = **${e(V.comE.imposta[1])}**`);
    for (const x of V.combinazioni) {
      const pr = r.prezzi.dopo[x.prezzo === 'min' ? 0 : 1]; const cc = r.costo.totale[x.costo === 'min' ? 0 : 1];
      L.push(`- Vendi dopo, prezzo ${x.prezzo} e costo ${x.costo}: max(0; ${e(pr)} − (${e(base)} + ${e(cc)})) × 0,26 = **${e(x.impostaDopo)}**`);
    }
  } else L.push(`- Non calcolata: ${({ 'esente-principale': 'abitazione principale (esente)', 'oltre-5-anni': 'comprata da più di 5 anni', 'non-indicato': 'acquisto entro 5 anni non indicato', 'superbonus': 'lavori Superbonus, solo avviso', 'manca-prezzo': 'manca il prezzo d’acquisto, solo avviso' })[pl.stato]} → imposta 0 in entrambe le vendite.`);
  for (const a of r.avvisi) L.push(`- Avviso: ${a.testo}`);
  L.push('', '### 5. Guadagno netto dei lavori', '',
    '| Se resti proprietario | Calcolo | Esito |', '|---|---|---|',
    `| Costo netto | min ${e(r.costo.totale[0])} − ${e(dm.totale)} = ${e(P.costoNetto.min)}; max ${e(r.costo.totale[1])} − ${e(dM.totale)} = ${e(P.costoNetto.max)} | |`,
    `| Guadagno minimo | ${e(r.aumento.min)} − ${e(P.costoNetto.max)} | **${e(P.guadagno.min)}** |`,
    `| Guadagno massimo | ${e(r.aumento.max)} − ${e(P.costoNetto.min)} | **${e(P.guadagno.max)}** |`, '',
    'Se vendi: (prezzo dopo − imposta dopo − costo lavori) − (prezzo oggi − imposta oggi), sulle quattro combinazioni.', '',
    '| Prezzi | Costo | Netto vendita com’è | di cui imposta plusvalenza com’è | Netto vendita dopo (già senza costo lavori) | di cui imposta plusvalenza dopo | Guadagno |', '|---|---|---|---|---|---|---|');
  for (const x of V.combinazioni) {
    const k = x.prezzo === 'min' ? 0 : 1;
    L.push(`| ${x.prezzo} | ${x.costo} | ${e(r.prezzi.oggi[k])} − ${e(V.comE.imposta[k])} = ${e(x.nettoOggi)} | ${e(V.comE.imposta[k])} | ${e(r.prezzi.dopo[k])} − ${e(x.impostaDopo)} − ${e(r.costo.totale[x.costo === 'min' ? 0 : 1])} = ${e(x.nettoDopo)} | ${e(x.impostaDopo)} | ${e(x.guadagno)} |`);
  }
  L.push('', `**Guadagno se vendi dopo i lavori: minimo ${e(V.guadagno.min)}, massimo ${e(V.guadagno.max)}.**`, '');
}
fs.writeFileSync(new URL('../CASI-S2.md', import.meta.url), L.join('\n'));
console.log('Scritto CASI-S2.md');
