#!/usr/bin/env node
// Aggiornamento semestrale delle quotazioni OMI di Vicenza (L840) in src/dati.js.
//
// Uso:
//   node tools/aggiorna-omi.mjs --csv <QI_..._VALORI.csv>       file della banca dati OMI (forniture AdE)
//   node tools/aggiorna-omi.mjs --html <cartella>               pagine risultato.php salvate (res_<zona>.html)
//   node tools/aggiorna-omi.mjs --scarica <AAAAS> [--salva dir] consultazione online AdE, es. 20261
//   opzioni: --prova (non scrive, mostra solo il rapporto)
//
// Cosa fa: legge le quotazioni di compravendita per le abitazioni civili, per zona e stato;
// conserva la corrispondenza zona -> nome d'uso (tools/zone-nomi.json); confronta con il
// src/dati.js esistente e segnala le zone mancanti o aggiunte e le variazioni oltre il 30%;
// riscrive SOLO il blocco OMI di src/dati.js, tra i marcatori, lasciando intatto il resto.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RADICE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATI = path.join(RADICE, 'src', 'dati.js');
const NOMI = path.join(RADICE, 'tools', 'zone-nomi.json');
const INIZIO = '// <OMI:inizio> generato da tools/aggiorna-omi.mjs — non modificare a mano';
const FINE = '// <OMI:fine>';
const COMUNE = 'L840';
const TIPOLOGIA = 'Abitazioni civili';
const SOGLIA = 0.30;
const FONTE = 'Agenzia delle Entrate, Banca dati delle quotazioni immobiliari (OMI)';
const URL_FONTE = 'https://www1.agenziaentrate.gov.it/servizi/Consultazione/ricerca.htm';

const STATI = { OTTIMO: 'ottimo', NORMALE: 'normale', SCADENTE: 'scadente' };

function argomenti(argv) {
  const a = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      const k = argv[i].slice(2);
      const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
      a[k] = v;
    }
  }
  return a;
}

const numero = (s) => {
  if (s == null) return null;
  const t = String(s).trim().replace(/\./g, '').replace(',', '.');
  if (t === '') return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
};

// ---------- lettori ----------

// Formato forniture OMI (QI_<id>_VALORI.csv, separatore ';', una riga di titolo prima dell'intestazione).
export function leggiCsv(testo) {
  const righe = testo.replace(/\r/g, '').split('\n').filter((r) => r.trim());
  const iInt = righe.findIndex((r) => /Comune_cat|Comune_amm/i.test(r) && /Zona/i.test(r));
  if (iInt < 0) throw new Error('CSV: intestazione OMI non trovata (attese colonne Comune_cat/Comune_amm, Zona, Stato, Compr_min…)');
  const int = righe[iInt].split(';').map((s) => s.trim());
  const col = (n) => int.findIndex((h) => h.toLowerCase() === n.toLowerCase());
  const c = {
    comune: col('Comune_amm') >= 0 ? col('Comune_amm') : col('Comune_cat'),
    zona: col('Zona'), tip: col('Descr_Tipologia'), stato: col('Stato'), prev: col('Stato_prev'),
    min: col('Compr_min'), max: col('Compr_max'), sup: col('Sup_NL_compr'), descr: col('Zona_Descr'),
  };
  for (const k of ['comune', 'zona', 'tip', 'stato', 'min', 'max']) if (c[k] < 0) throw new Error(`CSV: colonna mancante (${k})`);
  const semestre = (righe.slice(0, iInt).join(' ').match(/(20\d\d)\s*\/?\s*([12])|([12])\s*-\s*(20\d\d)/) || []);
  const out = [];
  for (const r of righe.slice(iInt + 1)) {
    const v = r.split(';').map((s) => s.trim());
    if (v[c.comune] !== COMUNE) continue;
    if (v[c.tip] !== TIPOLOGIA) continue;
    out.push({
      zona: v[c.zona], descrizione: c.descr >= 0 ? v[c.descr] : '',
      stato: v[c.stato].toUpperCase(), prevalente: c.prev >= 0 ? v[c.prev] === 'P' : null,
      min: numero(v[c.min]), max: numero(v[c.max]), superficie: c.sup >= 0 ? v[c.sup] : 'L',
    });
  }
  const sem = semestre[1] ? `${semestre[1]}${semestre[2]}` : semestre[4] ? `${semestre[4]}${semestre[3]}` : null;
  return { semestre: sem, righe: out };
}

// Pagina risultato.php della consultazione AdE.
export function leggiHtml(html) {
  const t = html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, '').replace(/<[^>]+>/g, '|')
    .replace(/&nbsp;/g, ' ').replace(/&euro;/g, '€').replace(/&agrave;/g, 'à').replace(/&egrave;/g, 'è')
    .replace(/\s*\|[\s|]*/g, '|');
  const sem = (t.match(/Anno (20\d\d) -\s+Semestre ([12])/) || []);
  const fz = (t.match(/Fascia\/zona:\|([^/|]*)\/([^|]*)/) || []);
  const cz = (t.match(/Codice di zona:\|([A-Z]\d+)/) || []);
  const zona = [null, cz[1], fz[1], fz[2]];
  const celle = t.split('|');
  const out = [];
  for (let i = 0; i < celle.length - 4; i++) {
    if (celle[i] !== TIPOLOGIA) continue;
    const stato = celle[i + 1];
    if (!/^(ottimo|normale|scadente)$/i.test(stato)) continue;
    const min = numero(celle[i + 2]); const max = numero(celle[i + 3]); const sup = celle[i + 4];
    if (min == null || max == null || !/^[LN]$/.test(sup)) continue; // riga senza valori di compravendita
    out.push({ zona: zona[1], descrizione: zona[3] ? `${zona[2]} – ${zona[3]}` : '', stato: stato.toUpperCase(),
      prevalente: stato === stato.toUpperCase(), min, max, superficie: sup });
  }
  return { semestre: sem[1] ? `${sem[1]}${sem[2]}` : null, righe: out };
}

// Consultazione online (stesso percorso della S1).
async function scarica(semestre, salva) {
  const U = 'https://www1.agenziaentrate.gov.it/servizi/Consultazione/ricerca.htm';
  const R = 'https://www1.agenziaentrate.gov.it/servizi/Consultazione/risultato.php';
  let cookie = '';
  const post = async (url, dati) => {
    const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded', cookie },
      body: new URLSearchParams(dati) });
    const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0];
    return Buffer.from(await r.arrayBuffer()).toString('latin1');
  };
  const base = { lingua: 'IT', pr: 'VI', co: COMUNE, anno_semestre: semestre };
  const elenco = await post(U, { ...base, level: '2' });
  const zone = [...elenco.matchAll(/value="(VI\d+)">([A-Z]\d+)\/([^/]*)\/([^<\n]*)/g)];
  if (!zone.length) throw new Error(`Nessuna zona trovata per il semestre ${semestre}`);
  const righe = [];
  for (const [, id, cod, fascia, descr] of zone) {
    const html = await post(R, { ...base, level: '4', linkzona: id, idstrada: '', codzona: cod,
      fasciazona: `${fascia}/${descr.trim()}`, utilizzo: 'Residenziale', bt1: 'Mostra valori' });
    if (salva) { fs.mkdirSync(salva, { recursive: true }); fs.writeFileSync(path.join(salva, `res_${cod}.html`), html, 'latin1'); }
    const p = leggiHtml(html);
    if (p.semestre && p.semestre !== semestre) throw new Error(`Zona ${cod}: semestre in pagina ${p.semestre} ≠ ${semestre}`);
    righe.push(...p.righe);
  }
  return { semestre, righe, zoneElenco: zone.map((z) => z[2]) };
}

// ---------- confronto e scrittura ----------

export function struttura(righe) {
  const z = {};
  for (const r of righe) {
    const s = STATI[r.stato]; if (!s) continue;
    z[r.zona] ??= { descrizioneOmi: r.descrizione, statoPrevalente: null, superficie: r.superficie, valori: {} };
    z[r.zona].valori[s] = [r.min, r.max];
    if (r.prevalente) z[r.zona].statoPrevalente = s;
  }
  return z;
}

export function confronta(prima, dopo) {
  const avvisi = [];
  const zp = Object.keys(prima || {}); const zd = Object.keys(dopo);
  for (const z of zp) if (!zd.includes(z)) avvisi.push(`ZONA MANCANTE: ${z} c'era nel semestre precedente e ora non c'è`);
  for (const z of zd) if (!zp.includes(z) && prima) avvisi.push(`ZONA AGGIUNTA: ${z}`);
  for (const z of zd) {
    if (!prima?.[z]) continue;
    for (const s of new Set([...Object.keys(prima[z].valori), ...Object.keys(dopo[z].valori)])) {
      const a = prima[z].valori[s]; const b = dopo[z].valori[s];
      if (!a || !b) { avvisi.push(`STATO ${!b ? 'SCOMPARSO' : 'NUOVO'}: ${z} ${s}`); continue; }
      [0, 1].forEach((i) => {
        const v = (b[i] - a[i]) / a[i];
        if (Math.abs(v) > SOGLIA) avvisi.push(`VARIAZIONE >30%: ${z} ${s} ${i ? 'max' : 'min'} ${a[i]} → ${b[i]} (${(v * 100).toFixed(1)}%)`);
      });
    }
  }
  return avvisi;
}

function leggiPrecedente() {
  if (!fs.existsSync(DATI)) return { testo: null, omi: null };
  const testo = fs.readFileSync(DATI, 'utf8');
  const m = testo.match(/export const OMI = (\{[\s\S]*?\n\});/);
  return { testo, omi: m ? JSON.parse(m[1]) : null };
}

function blocco(semestre, zone, nomi, origine) {
  const sem = `${semestre.slice(4)}° semestre ${semestre.slice(0, 4)}`;
  const omi = { semestre, etichetta: sem, fonte: FONTE, url: URL_FONTE, tipologia: TIPOLOGIA, comune: 'Vicenza (L840)',
    origine, generato: new Date().toISOString().slice(0, 10), unita: '€/m² superficie lorda (L)', zone: {} };
  for (const k of Object.keys(zone).sort()) omi.zone[k] = { nome: nomi[k] ?? null, ...zone[k] };
  return `${INIZIO}\nexport const OMI = ${JSON.stringify(omi, null, 2)};\n${FINE}`;
}

async function main() {
  const a = argomenti(process.argv.slice(2));
  let dati; let origine;
  if (a.csv) { dati = leggiCsv(fs.readFileSync(a.csv, 'latin1')); origine = `CSV ${path.basename(a.csv)}`; }
  else if (a.html) {
    const righe = []; let semestre = null;
    for (const f of fs.readdirSync(a.html).filter((f) => f.endsWith('.html')).sort()) {
      const p = leggiHtml(fs.readFileSync(path.join(a.html, f), 'latin1'));
      if (semestre && p.semestre && p.semestre !== semestre) throw new Error(`${f}: semestre ${p.semestre} diverso da ${semestre}`);
      semestre ??= p.semestre; righe.push(...p.righe);
    }
    dati = { semestre, righe }; origine = `pagine salvate ${path.relative(RADICE, path.resolve(a.html))}`;
  } else if (a.scarica) { dati = await scarica(String(a.scarica), a.salva); origine = `consultazione online ${new Date().toISOString().slice(0, 10)}`; }
  else { console.error('Indica --csv, --html o --scarica (vedi intestazione del file).'); process.exit(2); }

  if (!dati.semestre) { console.error('Semestre non riconosciuto nel file: interrotto.'); process.exit(1); }
  const zone = struttura(dati.righe);
  if (!Object.keys(zone).length) { console.error('Nessuna quotazione di abitazioni civili per Vicenza: interrotto.'); process.exit(1); }

  const nomi = JSON.parse(fs.readFileSync(NOMI, 'utf8'));
  const { testo, omi: prima } = leggiPrecedente();
  const avvisi = confronta(prima?.zone ?? null, zone);
  for (const z of Object.keys(zone)) if (!nomi[z]) avvisi.push(`NOME D'USO MANCANTE: ${z} (aggiungerlo in tools/zone-nomi.json)`);
  for (const z of Object.keys(nomi)) if (!z.startsWith('_') && !zone[z]) avvisi.push(`NOME D'USO SENZA ZONA: ${z}`);
  if (prima && prima.semestre === dati.semestre) avvisi.push(`STESSO SEMESTRE già presente (${dati.semestre}): nessun aggiornamento reale`);
  if (prima && prima.semestre > dati.semestre) avvisi.push(`ATTENZIONE: semestre ${dati.semestre} più vecchio di quello in dati.js (${prima.semestre})`);

  console.log(`Semestre letto: ${dati.semestre} · zone: ${Object.keys(zone).length} · righe: ${dati.righe.length}`);
  console.log(prima ? `Precedente in dati.js: ${prima.semestre}` : 'Nessun blocco OMI precedente in src/dati.js');
  console.log(avvisi.length ? `\nSegnalazioni (${avvisi.length}):\n- ${avvisi.join('\n- ')}` : '\nNessuna segnalazione.');

  if (a.prova) { console.log('\n--prova: src/dati.js non modificato.'); return; }
  const nuovo = blocco(dati.semestre, zone, nomi, origine);
  let out;
  if (testo && testo.includes(INIZIO)) out = testo.replace(new RegExp(`${INIZIO.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\s\\S]*?${FINE}`), nuovo);
  else out = `// src/dati.js — ogni valore con fonte e data (vedi FONTI.md).\n\n${nuovo}\n${testo ? '\n' + testo : ''}`;
  fs.mkdirSync(path.dirname(DATI), { recursive: true });
  fs.writeFileSync(DATI, out);
  console.log(`\nScritto ${path.relative(RADICE, DATI)}. Ora: rieseguire tutta la suite (node --test tests/) e far riscontrare ≥3 zone su Geopoi.`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main().catch((e) => { console.error(e.message); process.exit(1); });
}
