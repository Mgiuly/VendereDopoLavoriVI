import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as D from '../src/dati.js';
import * as calcolaModulo from '../src/calcolo.js';
import { calcola, detrazione, quotazione, numeroBagni, numeroFinestre } from '../src/calcolo.js';
import { CASI } from './casi.mjs';

test('ogni prezzo in VOCI coincide con il Prezzario 2026 (indice estratto dal file .ods)', () => {
  const idx = JSON.parse(fs.readFileSync('fonti/prezzario/idx-2026.json', 'utf8'));
  for (const [c, [, um, p]] of Object.entries(D.VOCI)) {
    assert.ok(idx[c], `codice assente nel Prezzario: ${c}`);
    assert.equal(Number(idx[c].p), p, `prezzo ${c}`);
    assert.equal(idx[c].um, um, `u.m. ${c}`);
  }
});

test('rapporto Scadente derivato = media B4 e C1, a 4 decimali', () => {
  const z = D.OMI.zone; const r = (a, b) => a / b;
  assert.equal(Math.round(((r(z.B4.valori.scadente[0], z.B4.valori.normale[0]) + r(z.C1.valori.scadente[0], z.C1.valori.normale[0])) / 2) * 1e4) / 1e4, D.SCADENTE_DERIVATO.rapportoMin);
  assert.equal(Math.round(((r(z.B4.valori.scadente[1], z.B4.valori.normale[1]) + r(z.C1.valori.scadente[1], z.C1.valori.normale[1])) / 2) * 1e4) / 1e4, D.SCADENTE_DERIVATO.rapportoMax);
  const q = quotazione(D.OMI, 'D1', 'scadente', D.SCADENTE_DERIVATO);
  assert.deepEqual([q.min, q.max, q.derivata], [505.37, 669.76, true]); // 1050×0,4813 ; 1400×0,4784
  assert.equal(quotazione(D.OMI, 'B4', 'scadente', D.SCADENTE_DERIVATO).derivata, false);
});

test('quantità Muse: bagni e finestre', () => {
  assert.equal(numeroBagni(90), 1); assert.equal(numeroBagni(90.5), 2);
  assert.equal(numeroFinestre(100), 9); assert.equal(numeroFinestre(96), 8);
});

test('detrazione: tetto 96.000 e aliquote per anno', () => {
  assert.equal(detrazione(130000, 2026, true, D).totale, 48000);
  assert.equal(detrazione(130000, 2026, false, D).totale, 34560);
  assert.equal(detrazione(50000, 2027, true, D).totale, 25000);
  assert.equal(detrazione(50000, 2027, false, D).totale, 18000);
  assert.throws(() => detrazione(1000, 2028, true, D));
});

test('R2 senza stato di partenza: non calcolabile, nessun numero inventato', () => {
  assert.equal(calcola({ zona: 'R2', m2: 100, stato: 'da aggiornare', lavori: ['bagno'], principale: true, anno: 2026 }, D).calcolabile, false);
});

// Valori attesi: ricalcolati da Muse al centesimo (27/12/2026); b e b-bis aggiornati alla regola «ottimo» integrale.
const ATTESI = {
  a: { oggi: [130000, 155000], dopo: [143500, 180500], costo: [20096.78, 26143.17], prop: [428.42, 15451.61], vend: [-12643.17, 5403.22] },
  b: { oggi: [59200, 71200], dopo: [216000, 296000], costo: [53480.75, 73072.07], prop: [120263.97, 198059.63], vend: [83727.93, 171319.25] },
  'b-bis': { oggi: [140600, 169100], dopo: [513000, 703000], costo: [112819.36, 156654.06], prop: [263745.94, 469080.64], vend: [215745.94, 421080.64] },
  c: { oggi: [84000, 112000], dopo: [112600, 132800], costo: [41818.59, 55102.34], prop: [-14465.5, 1836.1], vend: [-34302.34, -13218.59] }, // c: aliquote 2027 50/36 (30/12/2026)
  d: { oggi: [130000, 155000], dopo: [136750, 167750], costo: [10056.05, 14036.39], prop: [-268.19, 7721.98], vend: [-7286.39, 2693.95] },
  e: { prop: [-3231.63, 12638.06], vend: [-12643.17, 5403.22], impOggi: [0, 0], impDopo: [0, 0] },
  'e-bis': { vend: [-11603.17, 3998.38], impOggi: [1040, 7540], impDopo: [0, 8944.84] },
  f: { vend: [-12643.17, 5403.22], impOggi: [0, 0], impDopo: [0, 0] },
};
for (const [id, att] of Object.entries(ATTESI)) {
  test(`caso ${id}: ${CASI[id].titolo}`, () => {
    const r = calcola(CASI[id].input, D); const V = r.scenari.vendita;
    if (att.oggi) assert.deepEqual(r.prezzi.oggi, att.oggi);
    if (att.dopo) assert.deepEqual(r.prezzi.dopo, att.dopo);
    if (att.costo) assert.deepEqual(r.costo.totale, att.costo);
    if (att.prop) assert.deepEqual([r.scenari.proprietario.guadagno.min, r.scenari.proprietario.guadagno.max], att.prop);
    assert.deepEqual([V.guadagno.min, V.guadagno.max], att.vend);
    if (att.impOggi) assert.deepEqual(V.comE.imposta, att.impOggi);
    if (att.impDopo) assert.deepEqual([V.dopo.imposta.min, V.dopo.imposta.max], att.impDopo);
  });
}

test('regola OMI: un solo intervento sposta il valore dentro la forchetta (caso d: 15% dello scarto)', () => {
  const r = calcola(CASI.d.input, D);
  assert.equal(r.copertura.punti, 15); assert.equal(r.copertura.cambioPieno, false);
  assert.deepEqual(r.quotazioni.dopoEuroM2, [1367.5, 1677.5]); // 1300 + 0,15×450 ; 1550 + 0,15×850
  assert.ok(r.aumento.max <= 0.15 * (240000 - 155000) + 0.01);
});
test('soglia 80: un solo stato; «ottimo» solo con i cinque lavori integrali', () => {
  const { copertura } = calcolaModulo;
  const c75 = copertura(['bagno', 'cucina', 'impianti', 'termici', 'serramenti'], D); // 75: i cinque ma sotto soglia
  assert.equal(c75.cambioPieno, false); assert.equal(c75.integrale, false);
  const c80 = copertura(['bagno', 'impianti', 'termici', 'serramenti', 'pavimenti', 'cappotto'], D); // 80 senza cucina
  assert.equal(c80.cambioPieno, true); assert.equal(c80.integrale, false);
  const c85 = copertura(['bagno', 'cucina', 'impianti', 'serramenti', 'pavimenti', 'cappotto', 'tinteggiatura'], D); // 85 senza termico
  assert.equal(c85.cambioPieno, true); assert.equal(c85.integrale, false);
  const c80i = copertura(['bagno', 'cucina', 'impianti', 'termici', 'serramenti', 'tinteggiatura'], D); // 80 con i cinque
  assert.equal(c80i.integrale, true);
  assert.equal(Object.values(D.PESI).reduce((a, b) => a + b, 0), 100);
});
test('da scadente: integrale → «ottimo» (caso b); soglia senza i cinque → «normale»', () => {
  const r = calcola(CASI.b.input, D);
  assert.equal(r.quotazioni.statoDopo, 'ottimo'); assert.deepEqual(r.quotazioni.dopoEuroM2, [2700, 3700]);
  const senzaCucina = calcola({ ...CASI.b.input, lavori: CASI.b.input.lavori.filter((k) => k !== 'cucina') }, D); // 85
  assert.equal(senzaCucina.quotazioni.statoDopo, 'normale'); assert.deepEqual(senzaCucina.quotazioni.dopoEuroM2, [1500, 2050]);
  const sotto = calcola({ ...CASI.b.input, lavori: ['bagno', 'cucina', 'impianti', 'termici', 'serramenti'] }, D); // 75
  assert.equal(sotto.quotazioni.statoDopo, null);
  assert.deepEqual(sotto.quotazioni.dopoEuroM2, [740 + 0.75 * 760, 890 + 0.75 * 1160]);
});
test('plusvalenza: esenzioni e avvisi', () => {
  const base = { ...CASI.e.input };
  assert.equal(calcola({ ...base, principale: true }, D).plusvalenza.stato, 'esente-principale');
  const sb = calcola({ ...base, fisco: { ...base.fisco, superbonus: true } }, D);
  assert.equal(sb.plusvalenza.stato, 'superbonus'); assert.deepEqual(sb.scenari.vendita.comE.imposta, [0, 0]);
  assert.ok(sb.avvisi.some((a) => a.tipo === 'superbonus'));
  const np = calcola({ ...base, fisco: { entro5: true } }, D);
  assert.equal(np.plusvalenza.stato, 'manca-prezzo'); assert.ok(np.avvisi.some((a) => a.tipo === 'plusvalenza'));
  const pc = calcola({ ...base, fisco: { ...base.fisco, primaCasa: 'nonso' } }, D).avvisi.find((a) => a.tipo === 'prima-casa');
  assert.ok(pc && pc.condizionale);
  assert.equal(calcola({ ...base, fisco: { ...base.fisco, primaCasa: 'no' } }, D).avvisi.length, 0);
  assert.equal(calcola(CASI.f.input, D).avvisi.length, 0);
});
test('caso e-bis: il costo lavori entra nella base e riduce l’imposta dopo i lavori', () => {
  const V = calcola(CASI['e-bis'].input, D).scenari.vendita;
  const x = V.combinazioni.find((c) => c.prezzo === 'max' && c.costo === 'min');
  assert.equal(x.impostaDopo, 8944.84); // (180.500 − 126.000 − 20.096,78) × 0,26
});
test('arrotondamento metà per eccesso (5.028,025 → 5.028,03)', () => {
  assert.equal(detrazione(10056.05, 2026, true, D).totale, 5028.03);
});

test('minimo mai sopra il massimo, in ogni zona, stato, superficie e scenario', () => {
  const t = Object.keys(D.LAVORI);
  for (const zona of Object.keys(D.OMI.zone)) for (const stato of Object.keys(D.STATI_SCHEDA)) for (const m2 of [30, 55, 90, 91, 140, 250])
    for (const principale of [true, false]) for (const anno of [2026, 2027]) {
      const r = calcola({ zona, m2, stato, lavori: t, principale, anno, facciata: m2 * 1.2 }, D);
      if (!r.calcolabile) continue;
      assert.ok(r.aumento.min <= r.aumento.max);
      for (const s of ['proprietario', 'vendita']) assert.ok(r.scenari[s].guadagno.min <= r.scenari[s].guadagno.max, `${zona} ${stato} ${m2} ${s}`);
    }
});

test('cappotto senza metri quadri di facciata: errore, nessuna superficie usata in silenzio', () => {
  assert.throws(() => calcola({ zona: 'C1', m2: 100, stato: 'da aggiornare', lavori: ['cappotto'], principale: true, anno: 2026 }, D), /facciata/);
});

test('costi accessori 10% sui lavori, IVA su lavori + accessori', () => {
  const r = calcola(CASI.a.input, D).costo;
  assert.equal(r.accessori[0], Math.round(r.lavori[0] * 10) / 100);
  assert.equal(r.iva[1], Math.round(r.imponibile[1] * 10) / 100);
});

test('caso b: con 80 m² la spesa NON supera il tetto (riferito, non forzato)', () => {
  const r = calcola(CASI.b.input, D);
  assert.equal(r.detrazioneDettaglio.suCostoMax.tettoSuperato, false);
});
test('caso b-bis: 190 m², spesa sopra il tetto a entrambi gli estremi, detrazione ferma a 48.000', () => {
  const r = calcola(CASI['b-bis'].input, D);
  assert.ok(r.costo.totale[0] > 96000);
  assert.deepEqual([r.scenari.proprietario.detrazione.suCostoMin, r.scenari.proprietario.detrazione.suCostoMax], [48000, 48000]);
});
// Dal 30/12/2026 (aliquote 2027 al 36%): «resti proprietario» va da −14.466 € a +1.836 €, non più negativo ovunque.
test('caso c: scenario vendi dopo i lavori negativo su tutta la forchetta', () => {
  const r = calcola(CASI.c.input, D);
  for (const k of ['min', 'max']) assert.ok(r.scenari.vendita.guadagno[k] < 0, `vendita ${k}`);
});
