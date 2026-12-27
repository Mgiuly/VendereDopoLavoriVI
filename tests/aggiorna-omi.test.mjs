import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { leggiHtml, leggiCsv, struttura, confronta } from '../tools/aggiorna-omi.mjs';
import { OMI } from '../src/dati.js';

test('pagine salvate 1-2026: B4 come da FONTI.md', () => {
  const p = leggiHtml(fs.readFileSync('fonti/omi-2026-1/res_B4.html', 'latin1'));
  assert.equal(p.semestre, '20261');
  assert.deepEqual(struttura(p.righe).B4.valori, { ottimo: [2700, 3700], normale: [1500, 2050], scadente: [740, 890] });
});

test('dati.js: 13 zone, semestre dichiarato, ogni zona con nome e fonte', () => {
  assert.equal(OMI.semestre, '20261');
  assert.equal(Object.keys(OMI.zone).length, 13);
  assert.match(OMI.fonte, /Agenzia delle Entrate/);
  for (const [k, z] of Object.entries(OMI.zone)) assert.ok(z.nome, `nome mancante ${k}`);
});

test('confronto: zona mancante, aggiunta, variazione oltre 30%', () => {
  const a = { B4: { valori: { normale: [1000, 2000] } }, X1: { valori: { normale: [1, 2] } } };
  const b = { B4: { valori: { normale: [1350, 2000] } }, Y1: { valori: { normale: [1, 2] } } };
  const av = confronta(a, b).join('\n');
  assert.match(av, /ZONA MANCANTE: X1/);
  assert.match(av, /ZONA AGGIUNTA: Y1/);
  assert.match(av, /VARIAZIONE >30%: B4 normale min 1000 → 1350/);
  assert.equal(confronta({ B4: { valori: { normale: [1000, 2000] } } }, { B4: { valori: { normale: [1300, 2000] } } }).length, 0);
});

test('CSV forniture OMI: filtra Vicenza e abitazioni civili', () => {
  const csv = 'Quotazioni 2026/1\nArea;Prov;Comune_cat;Comune_amm;Zona;Descr_Tipologia;Stato;Stato_prev;Compr_min;Compr_max;Sup_NL_compr\n' +
    'NE;VI;L840;L840;B4;Abitazioni civili;NORMALE;P;1500;2050;L\nNE;VI;L840;L840;B4;Box;NORMALE;P;1250;1600;L\nNE;VI;A001;A001;B1;Abitazioni civili;OTTIMO;;1;2;L\n';
  const p = leggiCsv(csv);
  assert.equal(p.semestre, '20261');
  assert.equal(p.righe.length, 1);
  assert.deepEqual(struttura(p.righe).B4.valori.normale, [1500, 2050]);
});
