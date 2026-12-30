(function () {
  var D = { OMI: OMI, PREZZARIO: PREZZARIO, IVA: IVA, VOCI: VOCI, LAVORI: LAVORI, FACCIATA_PROPOSTA: FACCIATA_PROPOSTA,
    ACCESSORI: ACCESSORI, STATI_SCHEDA: STATI_SCHEDA, STATO_SUPERIORE: STATO_SUPERIORE, PESI: PESI, CAMBIO_STATO: CAMBIO_STATO,
    SCADENTE_DERIVATO: SCADENTE_DERIVATO, DETRAZIONE: DETRAZIONE, PLUSVALENZA: PLUSVALENZA, SUPERBONUS: SUPERBONUS, PRIMA_CASA: PRIMA_CASA };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var grp = function (s) { return s.replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  var eur = function (x) { var r = Math.round(x); return (r < 0 ? '−' : '') + grp(String(Math.abs(r))) + ' €'; };
  var num = function (x) { return String(Math.round(x * 100) / 100).replace('.', ','); };
  var pct = function (x) { return num(x * 100) + '%'; };
  var forchetta = function (a, b) {
    var k = function (x) { return '<span class="' + (Math.round(x) < 0 ? 'neg' : '') + '">' + eur(x) + '</span>'; };
    return '<span class="sep">da</span> ' + k(a) + ' <span class="sep">a</span> ' + k(b);
  };
  var rng = function (a, b) { return Math.round(a) === Math.round(b) ? eur(a) : eur(a) + ' – ' + eur(b); };
  var r4 = function (x) { return String(x).replace('.', ','); };
  var leggi = function (id) { var v = parseFloat(String($(id).value).replace(',', '.')); return isFinite(v) ? v : NaN; };
  var radio = function (n) { var r = document.querySelector('input[name=' + n + ']:checked'); return r ? r.value : null; };

  // zone: solo quelle calcolabili (serve lo stato «ottimo» e almeno il «normale»)
  var zone = Object.keys(D.OMI.zone).filter(function (k) { var v = D.OMI.zone[k].valori; return v.ottimo && v.normale; });
  var escluse = Object.keys(D.OMI.zone).filter(function (k) { return zone.indexOf(k) < 0; });
  $('zona').innerHTML = '<option value="">Scegli la zona</option>' + zone.map(function (k) {
    return '<option value="' + k + '">' + esc(D.OMI.zone[k].nome) + '</option>';
  }).join('');
  $('lavori').innerHTML = Object.keys(D.LAVORI).map(function (k) {
    return '<label class="choice"><input type="checkbox" name="lav" value="' + k + '"> ' + esc(D.LAVORI[k].etichetta) + '</label>';
  }).join('');
  $('w-cond').textContent = D.LAVORI.cappotto.avvertenza;

  function syncZona() {
    var z = D.OMI.zone[$('zona').value];
    $('h-zona').textContent = z ? 'Area OMI: ' + z.descrizioneOmi.toLowerCase().replace(/^./, function (c) { return c.toUpperCase(); }) + '.' :
      (escluse.length ? 'Non compaiono le zone per cui l’OMI non pubblica le quotazioni necessarie (' + escluse.map(function (k) { return D.OMI.zone[k].nome; }).join(', ') + ').' : '');
    syncStato();
  }
  function syncStato() {
    var z = D.OMI.zone[$('zona').value], s = radio('stato');
    $('h-stato').textContent = s === 'da ristrutturare' && z && !z.valori.scadente
      ? 'In questa zona l’OMI non pubblica lo stato «scadente»: il valore di oggi è una stima derivata (vedi le ipotesi).'
      : s === 'in ordine' ? 'Per l’OMI «da aggiornare» e «in ordine» hanno la stessa quotazione («normale»): cambia solo l’elenco dei lavori.' : '';
  }
  function syncAnno() {
    var a = radio('anno'), al = D.DETRAZIONE.aliquote[a];
    $('h-anno').textContent = 'Aliquote ' + a + ': ' + pct(al.principale) + ' abitazione principale, ' + pct(al.altro) + ' negli altri casi, su una spesa fino a ' + eur(D.DETRAZIONE.tetto) + '.' + (al.nota ? ' ' + al.nota : '');
  }
  var facciataToccata = false;
  function syncFacciata() {
    var on = document.querySelector('input[name=lav][value=cappotto]').checked, m2 = leggi('m2');
    $('w-facciata').hidden = !on;
    if (on && !facciataToccata && m2 > 0) $('facciata').value = Math.round(m2 * D.FACCIATA_PROPOSTA);
    $('h-facciata').textContent = 'Ipotesi: proposto ' + num(D.FACCIATA_PROPOSTA) + ' volte la superficie della casa. Correggilo con la misura reale.';
  }
  function syncEntro5() { $('w-entro5').hidden = radio('entro5') !== 'si'; }
  document.querySelectorAll('input[name=entro5]').forEach(function (r) { r.addEventListener('change', syncEntro5); });
  $('zona').addEventListener('change', syncZona);
  document.querySelectorAll('input[name=stato]').forEach(function (r) { r.addEventListener('change', syncStato); });
  document.querySelectorAll('input[name=anno]').forEach(function (r) { r.addEventListener('change', syncAnno); });
  document.querySelectorAll('input[name=lav]').forEach(function (r) { r.addEventListener('change', syncFacciata); });
  $('m2').addEventListener('input', syncFacciata);
  $('facciata').addEventListener('input', function () { facciataToccata = true; });

  function descriviQ(q, um) {
    var u = um === 'cad' ? '' : ' ' + um;
    switch (q.tipo) {
      case 'fisso': return num(q.n) + u;
      case 'perBagno': return num(q.n) + u + ' per bagno';
      case 'perM2': return num(q.k) + (um === 'm²' ? ' m² per m² di casa' : u + ' per m² di casa');
      case 'perM2Ceil': return 'una ogni ' + num(1 / q.k) + ' m² di casa, per eccesso';
      case 'finestre': return num(q.m2) + ' m² per finestra';
      case 'facciata': return 'i m² di facciata indicati';
    }
    return '';
  }

  function errore(t, id) {
    var e = $('err'); e.textContent = t; e.hidden = !t;
    document.querySelectorAll('[aria-invalid]').forEach(function (x) { x.removeAttribute('aria-invalid'); });
    if (id) { $(id).setAttribute('aria-invalid', 'true'); $(id).focus(); }
  }

  $('f').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var input = { zona: $('zona').value, m2: leggi('m2'), stato: radio('stato'), principale: radio('princ') === 'si', anno: Number(radio('anno')),
      lavori: Array.prototype.map.call(document.querySelectorAll('input[name=lav]:checked'), function (x) { return x.value; }) };
    var e5 = radio('entro5') === 'si';
    input.fisco = { entro5: e5 };
    if (e5) {
      var pa = leggi('acquisto'), ca = leggi('costiacq');
      if ($('acquisto').value !== '' && !(pa > 0)) return errore('Il prezzo d’acquisto deve essere un numero positivo, oppure lascia il campo vuoto.', 'acquisto');
      if ($('costiacq').value !== '' && !(ca >= 0)) return errore('I costi d’acquisto devono essere un numero, oppure lascia il campo vuoto.', 'costiacq');
      input.fisco.prezzoAcquisto = pa > 0 ? pa : null; input.fisco.costiAcquisto = ca > 0 ? ca : 0;
      input.fisco.primaCasa = radio('pc'); input.fisco.superbonus = radio('sb') === 'si';
    }
    if (!input.zona) return errore('Scegli la zona.', 'zona');
    if (!(input.m2 >= 10 && input.m2 <= 2000)) return errore('Indica i metri quadri (tra 10 e 2.000).', 'm2');
    if (!input.lavori.length) return errore('Spunta almeno un lavoro.');
    if (input.lavori.indexOf('cappotto') >= 0) {
      input.facciata = leggi('facciata');
      if (!(input.facciata > 0)) return errore('Indica i metri quadri di facciata.', 'facciata');
    }
    errore('');
    var r = calcola(input, D);
    if (!r.calcolabile) return errore(r.motivo);
    mostra(input, r);
  });

  function testoPlus(p) {
    switch (p.stato) {
      case 'esente-principale': return 'Imposta sulla plusvalenza: zero, perché hai indicato che è la casa in cui vivi.';
      case 'oltre-5-anni': return 'Imposta sulla plusvalenza: zero, perché l’hai comprata da più di 5 anni.';
      case 'calcolata': return 'Imposta sulla plusvalenza calcolata al ' + pct(D.PLUSVALENZA.aliquota) + ' su prezzo di vendita meno ' + eur(p.prezzoAcquisto) + ' d’acquisto e ' + eur(p.costiAcquisto) + ' di costi; nella vendita dopo i lavori si toglie anche il costo dei lavori. Il netto della vendita è già al netto dell’imposta.';
      default: return 'Imposta sulla plusvalenza: non conteggiata.';
    }
  }
  function testoClasse(cp, da, sup, sd) {
    if (sd === 'ottimo' && cp.integrale) return 'I lavori scelti pesano ' + cp.punti + ' su 100 e comprendono impianti, bagno, cucina e serramenti: è una ristrutturazione integrale e il valore dopo usa la fascia «ottimo».';
    if (sd) return 'I lavori scelti pesano ' + cp.punti + ' su 100: il valore dopo usa la fascia «' + sd + '». Per «ottimo» servono anche tutti e cinque: impianto elettrico, impianto termico, bagno, cucina e serramenti.';
    return 'I lavori scelti pesano ' + cp.punti + ' su 100: il valore resta nella fascia «' + da + '» e sale del ' + cp.punti + '% della distanza dalla fascia «' + sup + '».';
  }
  function mostra(q, r) {
    var h = [], c = r.costo, P = r.scenari.proprietario, V = r.scenari.vendita, z = D.OMI.zone[q.zona];
    var al = D.DETRAZIONE.aliquote[q.anno], aliq = q.principale ? al.principale : al.altro;
    var o = r.quotazioni.oggi, sup = r.quotazioni.superiore, sd = r.quotazioni.statoDopo, ed = r.quotazioni.dopoEuroM2, cp = r.copertura;
    var netD = V.combinazioni.map(function (x) { return x.nettoDopo; });
    h.push('<p class="badge-omi">Quotazioni OMI ' + esc(D.OMI.etichetta) + '</p>');

    h.push('<h2>Guadagno netto dei lavori</h2>');
    h.push('<p class="sheet-note">' + esc(z.nome) + ', ' + num(q.m2) + ' m², ' + esc(q.stato) + '. Il guadagno è l’aumento di valore meno il costo dei lavori: può essere negativo.</p>');
    h.push('<div class="esiti">');
    h.push('<div class="esito"><p class="kicker">Se resti proprietario</p><span class="big">' + forchetta(P.guadagno.min, P.guadagno.max) + '</span>' +
      '<p>Detrazione ' + pct(aliq) + ': ' + eur(P.detrazione.suCostoMin) + ' – ' + eur(P.detrazione.suCostoMax) + ', recuperata in ' + D.DETRAZIONE.rate + ' rate annuali. Serve imposta IRPEF sufficiente in ciascuno dei ' + D.DETRAZIONE.rate + ' anni.</p></div>');
    h.push('<div class="esito"><p class="kicker">Se vendi dopo i lavori</p><span class="big">' + forchetta(V.guadagno.min, V.guadagno.max) + '</span>' +
      '<p>Detrazione del venditore: zero nel conteggio. Le rate non ancora usate passano a chi compra, salvo un patto diverso nel rogito. Possono aiutare il prezzo, ma non sono un recupero per chi vende.</p></div>');
    h.push('</div>');
    h.push('<h2>Vendere com’è o dopo i lavori</h2><div class="tbl-wrap"><table class="vendite"><thead><tr><th scope="col">Voce</th><th scope="col">Vendi com’è</th><th scope="col">Vendi dopo i lavori</th></tr></thead><tbody>' +
      '<tr><td>Prezzo di vendita</td><td>' + eur(V.comE.prezzo[0]) + ' – ' + eur(V.comE.prezzo[1]) + '</td><td>' + eur(V.dopo.prezzo[0]) + ' – ' + eur(V.dopo.prezzo[1]) + '</td></tr>' +
      '<tr><td>Costo lavori</td><td>' + eur(0) + '</td><td>' + eur(V.dopo.costo[0]) + ' – ' + eur(V.dopo.costo[1]) + '</td></tr>' +
      '<tr><td>di cui imposta sulla plusvalenza</td><td>' + rng(V.comE.imposta[0], V.comE.imposta[1]) + '</td><td>' + rng(V.dopo.imposta.min, V.dopo.imposta.max) + '</td></tr>' +
      '<tr class="strong"><td>Netto della vendita</td><td>' + eur(V.comE.netto[0]) + ' – ' + eur(V.comE.netto[1]) + '</td><td>' + eur(Math.min.apply(null, netD)) + ' – ' + eur(Math.max.apply(null, netD)) + '</td></tr>' +
      '</tbody></table></div>');
    h.push('<p class="sheet-note">' + esc(testoPlus(r.plusvalenza)) + '</p>');
    r.avvisi.forEach(function (a) {
      h.push('<p class="avv">' + (a.condizionale ? 'Se non sai se hai usato le agevolazioni prima casa, controlla il tuo atto d’acquisto. ' : '') + esc(a.testo) + '</p>');
    });

    h.push('<h2>La classe dell’immobile</h2><p class="sheet-note">' + esc(D.CAMBIO_STATO.testo) + ' ' + esc(testoClasse(cp, o.statoOmi, sup.statoOmi, sd)) + '</p>');
    if (al.nota) h.push('<p class="avv">Pagamenti nel ' + q.anno + ': aliquote ' + pct(al.principale) + ' e ' + pct(al.altro) + ' della legge in vigore oggi. ' + esc(al.nota) + '</p>');

    h.push('<h2>Da dove vengono i numeri</h2><div class="cards">');
    h.push('<div class="card"><p class="kicker">Valore oggi</p><span class="v">' + eur(r.prezzi.oggi[0]) + ' – ' + eur(r.prezzi.oggi[1]) + '</span><small>OMI «' + o.statoOmi + '»: ' + eur(o.min) + ' – ' + eur(o.max) + ' al m²' +
      (o.derivata ? '. Stima derivata: l’OMI non pubblica lo stato «scadente» in questa zona; «normale» × ' + r4(D.SCADENTE_DERIVATO.rapportoMin) + ' (minimo) e × ' + r4(D.SCADENTE_DERIVATO.rapportoMax) + ' (massimo)' : '') + '</small></div>');
    h.push('<div class="card"><p class="kicker">Valore dopo i lavori</p><span class="v">' + '<span id="v-dopo-min">' + eur(r.prezzi.dopo[0]) + '</span> – <span id="v-dopo-max">' + eur(r.prezzi.dopo[1]) + '</span></span><small>' + (sd ? 'OMI «' + sd + '»' : 'Dentro la fascia, verso «' + sup.statoOmi + '» per il ' + cp.punti + '%') + ': ' + eur(ed[0]) + ' – ' + eur(ed[1]) + ' al m²</small></div>');
    h.push('<div class="card"><p class="kicker">Aumento di valore</p><span class="v">' + eur(r.aumento.min) + ' – ' + eur(r.aumento.max) + '</span><small>Differenza tra le due forchette, minimo con minimo e massimo con massimo</small></div>');
    h.push('<div class="card"><p class="kicker">Costo lavori</p><span class="v">' + eur(c.totale[0]) + ' – ' + eur(c.totale[1]) + '</span><small>IVA ' + pct(D.IVA.aliquota) + ' e costi accessori compresi</small></div>');
    h.push('<div class="card"><p class="kicker">Costo lavori a regime</p><span class="v">' + eur(P.costoNetto.min) + ' – ' + eur(P.costoNetto.max) + '</span><small>Al netto della detrazione piena, dopo ' + D.DETRAZIONE.rate + ' anni</small></div>');
    h.push('</div>');
    if (P.detrazione.suCostoMax < c.totale[1] * aliq - 0.005) h.push('<p class="avv">La spesa supera il tetto di ' + eur(D.DETRAZIONE.tetto) + ': oltre quella cifra la detrazione non cresce.</p>');

    h.push('<h2>Costo dei lavori, voce per voce</h2>');
    c.dettaglio.forEach(function (l) {
      h.push('<details class="dett"><summary>' + esc(l.etichetta) + '<span>' + eur(l.totale[0]) + ' – ' + eur(l.totale[1]) + '</span></summary><div class="tbl-wrap"><table><thead><tr><th>Voce</th><th>Codice Prezzario</th><th>Quantità</th><th>Minimo</th><th>Massimo</th></tr></thead><tbody>');
      l.righe.forEach(function (x) {
        h.push('<tr><td>' + esc(x.nome || x.descrizione) + '</td><td>' + esc(x.codici[0] === x.codici[1] ? x.codici[0] : x.codici[0] + ' / ' + x.codici[1]) + '</td><td>' + num(x.quantita) + ' ' + esc(x.um) + '</td><td>' + eur(x.importo[0]) + '</td><td>' + eur(x.importo[1]) + '</td></tr>');
      });
      h.push('</tbody></table></div>' + (l.avvertenza ? '<p class="avv">' + esc(l.avvertenza) + '</p>' : '') + '</details>');
    });
    h.push('<div class="tbl-wrap"><table><thead><tr><th>Riepilogo</th><th>Minimo</th><th>Massimo</th></tr></thead><tbody>' +
      '<tr><td>Lavori (Prezzario, IVA esclusa)</td><td>' + eur(c.lavori[0]) + '</td><td>' + eur(c.lavori[1]) + '</td></tr>' +
      '<tr><td>' + esc(D.ACCESSORI.etichetta) + ' (' + pct(D.ACCESSORI.aliquota) + ')</td><td>' + eur(c.accessori[0]) + '</td><td>' + eur(c.accessori[1]) + '</td></tr>' +
      '<tr><td>IVA ' + pct(D.IVA.aliquota) + '</td><td>' + eur(c.iva[0]) + '</td><td>' + eur(c.iva[1]) + '</td></tr>' +
      '<tr class="strong"><td>Costo lavori</td><td>' + eur(c.totale[0]) + '</td><td>' + eur(c.totale[1]) + '</td></tr></tbody></table></div>');

    h.push('<h2>Ipotesi</h2><ul class="list">');
    var ip = [
      'Lo stato «' + q.stato + '» corrisponde allo stato OMI «' + D.STATI_SCHEDA[q.stato] + '». Ogni lavoro ha un peso sul totale di 100: ' + Object.keys(D.PESI).map(function (k) { return D.LAVORI[k].etichetta.toLowerCase().replace(/ \(.*\)/, '') + ' ' + D.PESI[k]; }).join(', ') + '. Sotto ' + D.CAMBIO_STATO.soglia + ' il valore al m² sale dentro la fascia in proporzione al peso; da ' + D.CAMBIO_STATO.soglia + ' in su si passa alla fascia superiore; la fascia «ottimo» richiede anche tutti e cinque: impianto elettrico, impianto termico, bagno, cucina e serramenti. I pesi sono un’ipotesi da validare.',
      'Plusvalenza: ' + D.PLUSVALENZA.nota + ' Base: prezzo di vendita meno prezzo e costi d’acquisto e, se vendi dopo, meno il costo dei lavori. ' + D.PLUSVALENZA.esenzione,
      'Stima derivata dello stato «scadente», dove l’OMI non lo pubblica: «normale» della zona × ' + r4(D.SCADENTE_DERIVATO.rapportoMin) + ' per il minimo e × ' + r4(D.SCADENTE_DERIVATO.rapportoMax) + ' per il massimo. Sono le medie dei rapporti scadente/normale delle due zone in cui l’OMI pubblica entrambi gli stati (centro storico e prima cintura).',
      'Quantità: un bagno fino a 90 m², due oltre; una finestra ogni 12 m², per eccesso; pavimenti sull’85% della superficie; pareti da tinteggiare pari a 2,6 volte la superficie.',
      'Forchette: il minimo usa i prezzi unitari più alti del Prezzario, il massimo quelli più bassi; guadagno minimo = aumento minimo − costo massimo, guadagno massimo = aumento massimo − costo minimo.',
      'IVA al ' + pct(D.IVA.aliquota) + ' (interventi di recupero su abitazioni) su lavori e costi accessori. La detrazione si calcola sulla spesa IVA compresa.',
      D.ACCESSORI.etichetta + ': ' + pct(D.ACCESSORI.aliquota) + ' del costo dei lavori. ' + D.ACCESSORI.nota + ' Restano fuori: arredo e elettrodomestici della cucina, eventuali opere strutturali, parti comuni condominiali diverse dal cappotto, traslochi e affitto durante il cantiere, spese di vendita.',
    ];
    ip.forEach(function (t) { h.push('<li>' + esc(t) + '</li>'); });
    h.push('<li>Che cosa comprende ogni lavoro (ipotesi dichiarate, da verificare con un tecnico):<ul class="list">');
    q.lavori.forEach(function (k) {
      var l = D.LAVORI[k];
      h.push('<li><b>' + esc(l.etichetta) + '</b> — ' + esc(l.regola.replace(/ \(P-[A-Z]+[^)]*\)/g, '')) + ': ' + l.righe.map(function (x) { var v = D.VOCI[x.v[0]]; return esc((x.nome || v[0]).toLowerCase()) + ' (' + esc(descriviQ(x.q, v[1])) + ')'; }).join('; ') + '.</li>');
    });
    h.push('</ul></li>');
    h.push('<li>Fonti: ' + esc(D.OMI.fonte) + ', ' + esc(D.OMI.etichetta) + ', ' + esc(D.OMI.unita) + ' (<a href="' + esc(D.OMI.url) + '">consultazione</a>); ' + esc(D.PREZZARIO.nome) + ', ' + esc(D.PREZZARIO.atto) + ' (<a href="' + esc(D.PREZZARIO.url) + '">Regione del Veneto</a>); plusvalenza: ' + esc(D.PLUSVALENZA.fonte) + '; prima casa: ' + esc(D.PRIMA_CASA.fonte) + '; detrazione: ' + esc(al.fonte) + ', tetto ' + eur(D.DETRAZIONE.tetto) + ' per unità, ' + D.DETRAZIONE.rate + ' rate.</li>');
    h.push('</ul>');

    h.push('<h2>Avvertenze</h2><ul class="list">');
    ['Sono stime su forchette OMI e di cantiere, non una valutazione dell’immobile.',
      'I tempi del cantiere e della vendita non sono conteggiati nel numero.',
      'Per i lavori veri serve un computo metrico di un tecnico: le quantità qui sono ipotesi medie.',
      'La detrazione segue le regole dell’anno in cui paghi i lavori e richiede imposta IRPEF sufficiente per tutti i ' + D.DETRAZIONE.rate + ' anni.',
      'Donazioni, successioni e casi particolari della plusvalenza non sono trattati.',
      'I prezzi del Prezzario regionale sono pensati per gli appalti pubblici: in un cantiere privato possono essere più alti o più bassi.'
    ].forEach(function (t) { h.push('<li>' + esc(t) + '</li>'); });
    h.push('</ul>');
    h.push('<div class="actions azioni-contatto"><a class="btn btn-primary" href="https://cal.com/marco-giuliato-rhqsn0/valutazione-riservata" target="_top" rel="noopener">Chiedi una valutazione riservata</a>' +
      '<a class="btn btn-secondary" href="https://wa.me/390444525447?text=Buongiorno%2C%20ho%20usato%20lo%20strumento%20%C2%ABVendere%20ora%20o%20dopo%20i%20lavori%3F%C2%BB%20sul%20vostro%20sito%20e%20vorrei%20parlarne." target="_top" rel="noopener">Scrivici su WhatsApp</a></div>');
    h.push('<p class="riga-stampa print-only">Stampato il ' + new Date().toLocaleDateString('it-IT') + ' · Quotazioni OMI ' + esc(D.OMI.etichetta) + ' · ' + esc(location.href.split('#')[0]) + '</p>');
    h.push('<div class="actions"><button type="button" class="btn btn-secondary" id="btn-print">Stampa</button></div>');

    var el = $('res'); el.innerHTML = h.join(''); el.hidden = false;
    // motion kit: il valore finale stimato scorre fino alla cifra esatta, con il formatter della pagina
    GBMotion.animateNumber($('v-dopo-min'), r.prezzi.dopo[0], { format: eur, from: 0 });
    GBMotion.animateNumber($('v-dopo-max'), r.prezzi.dopo[1], { format: eur, from: 0 });
    $('btn-print').addEventListener('click', function () { window.print(); });
    el.classList.remove('reveal'); void el.offsetWidth; el.classList.add('reveal');
    el.focus({ preventScroll: true });
    el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  syncZona(); syncAnno(); syncFacciata(); syncEntro5();
  // in stampa le tabelle voce per voce vanno aperte
  window.addEventListener('beforeprint', function () { document.querySelectorAll('details.dett').forEach(function (d) { d.dataset.chiuso = d.open ? '' : '1'; d.open = true; }); });
  window.addEventListener('afterprint', function () { document.querySelectorAll('details.dett').forEach(function (d) { if (d.dataset.chiuso) d.open = false; }); });

  // Altezza dinamica nell'iframe — stesso protocollo delle utility pubblicate
  (function () {
    if (window.parent === window) return;
    var last = 0;
    var send = function () {
      var height = Math.ceil(document.body.getBoundingClientRect().height);
      if (height && height !== last) { last = height; window.parent.postMessage({ source: 'gb-calcolatore', type: 'height', height: height }, '*'); }
    };
    if ('ResizeObserver' in window) new ResizeObserver(send).observe(document.body);
    window.addEventListener('load', send); send();
  })();
})();
