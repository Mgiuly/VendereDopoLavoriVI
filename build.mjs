// Genera vendere-dopo-lavori.html (file unico autonomo) da src/.
import { readFileSync, writeFileSync } from 'node:fs';
const js = (f) => readFileSync(f, 'utf8').replace(/^export /gm, '').replace(/^import .*$/gm, '');
const html = readFileSync('src/pagina.html', 'utf8')
  .replace('/*STILE_COMUNE*/', () => readFileSync('src/stile-comune.css', 'utf8'))
  .replace('/*STILE*/', () => readFileSync('src/stile.css', 'utf8'))
  .replace('/*DATI*/', () => js('src/dati.js'))
  .replace('/*CALCOLO*/', () => js('src/calcolo.js'))
  .replace('/*UI*/', () => readFileSync('src/ui.js', 'utf8'))
  .replace('/*MOTION*/', () => readFileSync('motion-kit.js', 'utf8'));
writeFileSync('vendere-dopo-lavori.html', html);
const ext = [...html.matchAll(/(?:src|href)=["'](https?:[^"']+)/g)].map((m) => m[1]);
console.log('scritto vendere-dopo-lavori.html', html.length, 'byte; riferimenti esterni:', [...new Set(ext)].join(', '));
const ammessi = (u) => u.startsWith('https://fonts.g') || u === 'https://cal.com/marco-giuliato-rhqsn0/valutazione-riservata' || u.startsWith('https://wa.me/390444525447?text=');
if (ext.some((u) => !ammessi(u))) { console.error('Riferimento esterno non ammesso'); process.exit(1); }
for (const vietata of [/gratuit/i, /ti conviene/i, /provvigion/i]) if (vietata.test(html.replace(/<script>[\s\S]*?<\/script>/, ''))) { console.error('Lessico vietato:', vietata); process.exit(1); }
