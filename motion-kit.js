/* Giuliato e Battistin — Motion Kit (vanilla JS, nessun framework, nessuna richiesta esterna)
   Due funzioni:
   1) Curve di easing cubic-bezier calcolate in JS (stessa matematica della libreria bezier-easing).
   2) Animazione dei totali: il numero scorre dal valore precedente al nuovo con easing premium.
   Rispetta prefers-reduced-motion: in quel caso il valore viene impostato subito, senza animazione.
*/
(function () {
  'use strict';

  // --- Cubic bezier solver (Newton-Raphson con ripiego in bisezione) ---
  function cubicBezier(x1, y1, x2, y2) {
    var NEWTON_ITERATIONS = 4, NEWTON_MIN_SLOPE = 0.001,
        SUBDIVISION_PRECISION = 0.0000001, SUBDIVISION_MAX_ITERATIONS = 10,
        K_SPLINE_TABLE_SIZE = 11, K_SAMPLE_STEP_SIZE = 1.0 / (K_SPLINE_TABLE_SIZE - 1.0);
    var sampleValues = new Float32Array(K_SPLINE_TABLE_SIZE);
    function A(a1, a2) { return 1.0 - 3.0 * a2 + 3.0 * a1; }
    function B(a1, a2) { return 3.0 * a2 - 6.0 * a1; }
    function C(a1) { return 3.0 * a1; }
    function calcBezier(t, a1, a2) { return ((A(a1, a2) * t + B(a1, a2)) * t + C(a1)) * t; }
    function getSlope(t, a1, a2) { return 3.0 * A(a1, a2) * t * t + 2.0 * B(a1, a2) * t + C(a1); }
    for (var i = 0; i < K_SPLINE_TABLE_SIZE; ++i) sampleValues[i] = calcBezier(i * K_SAMPLE_STEP_SIZE, x1, x2);
    function getTForX(x) {
      var intervalStart = 0.0, currentSample = 1;
      while (currentSample !== K_SPLINE_TABLE_SIZE - 1 && sampleValues[currentSample] <= x) {
        intervalStart += K_SAMPLE_STEP_SIZE; ++currentSample;
      }
      --currentSample;
      var dist = (x - sampleValues[currentSample]) / (sampleValues[currentSample + 1] - sampleValues[currentSample]);
      var guessForT = intervalStart + dist * K_SAMPLE_STEP_SIZE;
      var initialSlope = getSlope(guessForT, x1, x2);
      if (initialSlope >= NEWTON_MIN_SLOPE) {
        for (var n = 0; n < NEWTON_ITERATIONS; ++n) {
          var slope = getSlope(guessForT, x1, x2);
          if (slope === 0.0) return guessForT;
          guessForT -= (calcBezier(guessForT, x1, x2) - x) / slope;
        }
        return guessForT;
      }
      if (initialSlope === 0.0) return guessForT;
      var a = intervalStart, b = intervalStart + K_SAMPLE_STEP_SIZE, t = guessForT, m = 0;
      while (Math.abs(calcBezier(t, x1, x2) - x) > SUBDIVISION_PRECISION && ++m < SUBDIVISION_MAX_ITERATIONS) {
        if (x > calcBezier(t, x1, x2)) a = t; else b = t;
        t = (b - a) * 0.5 + a;
      }
      return t;
    }
    return function (x) {
      if (x1 === y1 && x2 === y2) return x;
      if (x === 0) return 0;
      if (x === 1) return 1;
      return calcBezier(getTForX(x), y1, y2);
    };
  }

  // Curve del design system: uscita lunga e morbida, arrivo senza rimbalzi.
  var EASE_PREMIUM = cubicBezier(0.22, 1, 0.36, 1);
  var EASE_SOFT = cubicBezier(0.33, 1, 0.68, 1);

  function reducedMotion() {
    return typeof window !== 'undefined' && window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* animateNumber(el, to, options)
     - el: elemento il cui testo mostra la cifra.
     - to: valore numerico finale.
     - options.format: funzione (numero) -> stringa; usare SEMPRE il formatter già presente nella pagina.
     - options.duration: millisecondi (predefinito 650).
     - options.from: valore di partenza; se assente, usa l'ultimo valore animato sull'elemento o 0.
     Ogni nuova chiamata sullo stesso elemento annulla l'animazione precedente e riparte dal valore corrente. */
  function animateNumber(el, to, options) {
    if (!el) return;
    options = options || {};
    var format = options.format || function (v) { return String(Math.round(v)); };
    var duration = options.duration || 650;
    var from = (typeof options.from === 'number') ? options.from
      : (typeof el._gbValue === 'number' ? el._gbValue : 0);
    if (el._gbRaf) cancelAnimationFrame(el._gbRaf);
    el._gbValue = to;
    if (reducedMotion() || duration <= 0 || from === to) {
      el.textContent = format(to);
      return;
    }
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var v = from + (to - from) * EASE_PREMIUM(p);
      el.textContent = format(v);
      if (p < 1) { el._gbRaf = requestAnimationFrame(step); }
      else { el.textContent = format(to); el._gbRaf = null; }
    }
    el._gbRaf = requestAnimationFrame(step);
  }

  var api = { cubicBezier: cubicBezier, EASE_PREMIUM: EASE_PREMIUM, EASE_SOFT: EASE_SOFT, animateNumber: animateNumber };
  if (typeof window !== 'undefined') window.GBMotion = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
