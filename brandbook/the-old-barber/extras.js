/* ==========================================================
   Extras del brandbook de The Old Barber
   Construcción: reproduce el trazo del monograma capa por capa.
   ========================================================== */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Construcción paso a paso ---------- */
  var lienzo = $('#lienzoConstr'), play = $('#constrPlay');
  // Reinicia la animación: quita la clase, fuerza el recálculo y la vuelve a poner
  function reproducir() {
    if (!lienzo || quieto.matches) return;
    lienzo.classList.remove('reproducir');
    void lienzo.getBoundingClientRect();
    lienzo.classList.add('reproducir');
  }
  if (play) play.addEventListener('click', function () {
    // Antes de reproducir se muestran todas las capas
    $$('.capas input[data-capa]').forEach(function (inp) {
      if (!inp.checked) { inp.checked = true; inp.dispatchEvent(new Event('change')); }
    });
    reproducir();
  });
  // La primera vez que la sección entra en pantalla se reproduce sola
  if (lienzo && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ents) {
      if (ents[0].isIntersecting) { reproducir(); io.disconnect(); }
    }, { threshold: .35 });
    io.observe(lienzo);
  }
})();
