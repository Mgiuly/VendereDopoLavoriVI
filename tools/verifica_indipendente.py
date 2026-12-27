# Ricalcolo indipendente dal motore (Python, Decimal) dei casi a, b, b-bis, d, e-bis.
# Regole trascritte da FONTI.md §5–§6 (non importate da src/): quantità, pesi, regola definitiva del cambio di stato.
# Prezzi unitari letti dall'indice del file .ods del Prezzario 2026; quotazioni OMI trascritte da FONTI.md §1.
# Uso: python3 tools/verifica_indipendente.py  (esegue il motore via node solo per il confronto).
import json, subprocess
from decimal import Decimal as D, ROUND_HALF_UP
subprocess.run(['node','-e',"import('./src/dati.js').then(async D=>{const {calcola}=await import('./src/calcolo.js');const {CASI}=await import('./tests/casi.mjs');const fs=await import('node:fs');const o={};for(const k of ['a','b','b-bis','d','e-bis'])o[k]=calcola(CASI[k].input,D);fs.writeFileSync('/tmp/ae.json',JSON.stringify(o))})"],check=True)
r=lambda x:D(x).quantize(D('0.01'),ROUND_HALF_UP)
M=json.load(open('/tmp/ae.json'));idx=json.load(open('fonti/prezzario/idx-2026.json'));P=lambda c:D(idx[c]['p'])
# OMI 1-2026 €/m² (FONTI.md §1)
OMI={'C1':{'normale':(1300,1550),'ottimo':(1750,2400)},'B4':{'scadente':(740,890),'normale':(1500,2050),'ottimo':(2700,3700)}}
PESI={'bagno':15,'cucina':15,'impianti':15,'termici':15,'serramenti':15,'pavimenti':10,'cappotto':10,'tinteggiatura':5}
SUP={'scadente':'normale','normale':'ottimo'};INTEGRALE={'impianti','termici','bagno','cucina','serramenti'}
def righe(lav,S,fac):
  b=1 if S<=90 else 2;fin=D(-(-S//12));S=D(S);R=[]
  if 'bagno' in lav: R+=[('VEN26-01.05.26.a','VEN26-01.05.26.a',4*b),('VEN26-01.05.15.00','VEN26-01.05.15.00',20*b),('VEN26-01.05.21.c','VEN26-01.05.21.c',5*b),('VEN26-01.13.07.00','VEN26-01.13.07.00',5*b),('VEN26-01.14.04.a','VEN26-01.14.04.b',25*b),('VEN26-11.03.36.01','VEN26-11.03.36.02',b),('VEN26-11.03.10.01','VEN26-11.03.10.02',b),('VEN26-11.03.16.04','VEN26-11.03.16.05',b),('VEN26-11.03.30.01','VEN26-11.03.30.02',b),('VEN26-11.03.02.01','VEN26-11.03.02.01',b),('VEN26-11.02.11.01','VEN26-11.02.11.01',b),('VEN26-11.02.11.02','VEN26-11.02.11.02',b),('VEN26-11.02.38.01','VEN26-11.02.38.01',b),('VEN26-11.02.03.01','VEN26-11.02.03.01',b),('VEN26-11.02.01.01','VEN26-11.02.01.01',4*b),('VEN26-11.03.33.02','VEN26-11.03.33.07',8*b)]
  if 'cucina' in lav: R+=[('VEN26-01.05.15.00','VEN26-01.05.15.00',6),('VEN26-01.14.04.a','VEN26-01.14.04.b',6),('VEN26-11.02.01.01','VEN26-11.02.01.01',1),('VEN26-11.03.33.02','VEN26-11.03.33.04',3),('VEN26-10.01.44.10','VEN26-10.01.44.18',6)]
  if 'impianti' in lav: R+=[('VEN26-10.01.44.10','VEN26-10.01.44.03',D('0.5')*S),('VEN26-10.01.56.02','VEN26-10.01.56.04',1),('VEN26-10.01.13.02','VEN26-10.01.13.03',2)]
  if 'termici' in lav: R+=[('VEN26-12.02.84a.01','VEN26-12.02.84a.02',1),('VEN26-12.02.48.02','VEN26-12.02.48.02',D('0.1')*S),('VEN26-12.02.75.02','VEN26-12.02.75.02',-(-S//10))]
  if 'serramenti' in lav: R+=[('VEN26-01.05.07.a','VEN26-01.05.07.a',fin*D('1.8')),('VEN26-01.25.25.c','VEN26-01.25.25.g',fin*D('1.8'))]
  if 'pavimenti' in lav: R+=[(c1,c2,D('0.85')*S) for c1,c2 in [('VEN26-01.05.21.c','VEN26-01.05.21.c'),('VEN26-01.13.07.00','VEN26-01.13.07.00'),('VEN26-01.14.04.a','VEN26-01.14.04.b')]]
  if 'tinteggiatura' in lav: R+=[('VEN26-01.28.05.a','VEN26-01.28.06.00',D('2.6')*S)]
  if 'cappotto' in lav: R+=[('VEN26-01CAM.04.03.a','VEN26-01CAM.04.03.g',D(fac)),('VEN26-21.01.85.a','VEN26-21.01.85.a',D(fac))]
  return R
def costi(lav,S,fac):
  R=righe(lav,S,fac);t=[sum(r(D(q)*P(x if i==0 else y)) for x,y,q in R) for i in (0,1)]
  acc=[r(v*D('0.1')) for v in t];imp=[t[i]+acc[i] for i in (0,1)];iva=[r(v*D('0.1')) for v in imp]
  return [imp[i]+iva[i] for i in (0,1)]
def euro_m2_dopo(zona,stato,lav):
  cov=D(sum(PESI[k] for k in lav));oggi=OMI[zona][stato];sup=SUP[stato]
  if cov>=80: arrivo='ottimo' if INTEGRALE<=set(lav) else sup; return [D(x) for x in OMI[zona][arrivo]],cov,arrivo
  s=OMI[zona][sup];q=cov/100
  return [r(D(oggi[i])+q*(D(s[i])-D(oggi[i]))) for i in (0,1)],cov,None
T8=list(PESI)
CASI=[('a','C1',100,'normale',['bagno','serramenti'],D('0.5'),None,None),('b','B4',80,'scadente',T8,D('0.5'),None,96),
  ('b-bis','B4',190,'scadente',T8,D('0.5'),None,228),('d','C1',100,'normale',['bagno'],D('0.5'),None,None),
  ('e-bis','C1',100,'normale',['bagno','serramenti'],D('0.36'),D(126000),None)]
out=['## Verifica indipendente della CLI (27/12/2026): casi a, b, b-bis, d ed e-bis','','Ricalcolo fuori dal motore (`tools/verifica_indipendente.py`, Python con aritmetica decimale): prezzi letti dall’indice del file .ods del Prezzario 2026, quantità, pesi e regola definitiva del cambio di stato trascritti da FONTI.md §5–§6 (sotto 80 interpolazione; da 80 un solo stato; «ottimo» con copertura ≥ 80 e impianto elettrico, termico, bagno, cucina e serramenti). Confronto passaggio per passaggio con il motore.','','| Caso | Passaggio | Ricalcolo | Motore | Esito |','|---|---|---|---|---|']
nd=0
def chk(caso,n,a,b):
  global nd
  ok=all(r(a[i])==r(str(b[i])) for i in range(len(a)));nd+=0 if ok else 1
  out.append(f"| {caso} | {n} | {' – '.join(str(r(x)) for x in a)} | {' – '.join(f'{x:.2f}' for x in b)} | {'uguale' if ok else '**DIFFERENZA**'} |")
for caso,zona,S,stato,lav,aliq,acq,fac in CASI:
  m=M[caso];e,cov,arrivo=euro_m2_dopo(zona,stato,lav)
  oggi=[D(OMI[zona][stato][i])*S for i in (0,1)];dopo=[e[0]*S,e[1]*S];T=costi(lav,S,fac)
  au=sorted([dopo[0]-oggi[0],dopo[1]-oggi[1]]);det=[r(min(t,D(96000))*aliq) for t in T]
  gp=[au[0]-(T[1]-det[1]),au[1]-(T[0]-det[0])]
  tax=lambda p,c:r(max(D(0),p-(acq+c))*D('0.26')) if acq else D(0)
  g=[(dopo[k]-tax(dopo[k],T[j])-T[j])-(oggi[k]-tax(oggi[k],0)) for k in (0,1) for j in (0,1)]
  out.append(f"| {caso} | Copertura e fascia dopo | {cov} → {arrivo or 'interpolazione'} | {m['copertura']['punti']} → {m['quotazioni']['statoDopo'] or 'interpolazione'} | {'uguale' if (cov==m['copertura']['punti'] and arrivo==m['quotazioni']['statoDopo']) else '**DIFFERENZA**'} |")
  if not (cov==m['copertura']['punti'] and arrivo==m['quotazioni']['statoDopo']): nd+=1
  chk(caso,'Prezzo oggi',oggi,m['prezzi']['oggi']);chk(caso,'€/m² dopo',e,m['quotazioni']['dopoEuroM2']);chk(caso,'Prezzo dopo',dopo,m['prezzi']['dopo']);chk(caso,'Costo IVA compresa',T,m['costo']['totale'])
  chk(caso,'Detrazione su costo min/max',det,[m['scenari']['proprietario']['detrazione']['suCostoMin'],m['scenari']['proprietario']['detrazione']['suCostoMax']])
  chk(caso,'Guadagno resti proprietario',gp,[m['scenari']['proprietario']['guadagno']['min'],m['scenari']['proprietario']['guadagno']['max']])
  if acq: chk(caso,'Imposta plusvalenza com’è',[tax(oggi[0],0),tax(oggi[1],0)],m['scenari']['vendita']['comE']['imposta'])
  chk(caso,'Guadagno se vendi',[min(g),max(g)],[m['scenari']['vendita']['guadagno']['min'],m['scenari']['vendita']['guadagno']['max']])
out+=['',f'**Differenze trovate: {nd}.**','','Storia: una prima esecuzione (casi a, d, e-bis) aveva trovato 2 differenze sul caso d: detrazione 10.056,05 × 0,5 = 5.028,025, che il motore arrotondava a 5.028,02 per un errore di virgola mobile; corretto l’arrotondamento del motore (metà per eccesso). Estensione a b e b-bis dopo la decisione di Muse del 27/12/2026 sulla fascia «ottimo».','']
open('tests/verifica-a.md','w').write('\n'.join(out));print('differenze',nd)
