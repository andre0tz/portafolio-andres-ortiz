/* ==========================================================
   Extras del brandbook de The Old Barber
   1. Construcción: reproduce el trazo del monograma capa por capa.
   2. Instagram: visor de historias dentro del teléfono, que se abre
      desde el anillo de la foto de perfil, las destacadas o la lista.
   ========================================================== */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- 1. Construcción paso a paso ---------- */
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

  /* ---------- 2. Historias de Instagram ---------- */
  // El teléfono muestra las seis historias en bucle mientras la sección está en pantalla
  var visor = $('#igHistorias');
  if (!visor) return;
  var imgs = $$('.ig-historias__img', visor), barras = $$('.ig-historias__barras b', visor);
  var DURA = 5000;                       // cada historia dura 5 segundos
  var actual = 0, inicio = 0, cuadro = null, enPantalla = false;

  // Muestra la historia n (al pasar la última vuelve a la primera) y reinicia su barra
  function mostrar(n) {
    actual = (n + imgs.length) % imgs.length;
    inicio = performance.now();
    imgs.forEach(function (im, i) { im.classList.toggle('activa', i === actual); });
    barras.forEach(function (b, i) { b.style.width = i < actual ? '100%' : '0%'; });
    $$('.historias-info button').forEach(function (b) { b.classList.toggle('activo', b.dataset.historia === String(actual)); });
  }
  // Avanza la barra de la historia activa; al llenarse pasa a la siguiente
  function avanzar(t) {
    var p = Math.min(1, (t - inicio) / DURA);
    barras[actual].style.width = (p * 100) + '%';
    if (p >= 1) mostrar(actual + 1);
    cuadro = requestAnimationFrame(avanzar);
  }
  function reproducir() { cancelAnimationFrame(cuadro); if (!quieto.matches) cuadro = requestAnimationFrame(avanzar); }
  function pausar() { cancelAnimationFrame(cuadro); }

  mostrar(0);
  $$('[data-historia]').forEach(function (b) {
    b.addEventListener('click', function () { mostrar(Number(b.dataset.historia)); if (enPantalla) reproducir(); });
  });
  $('#igHistSig').addEventListener('click', function () { mostrar(actual + 1); });
  $('#igHistAtras').addEventListener('click', function () { mostrar(actual - 1); });
  // Solo corre el tiempo cuando el teléfono se ve
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (ents) {
      enPantalla = ents[0].isIntersecting;
      if (enPantalla) { inicio = performance.now(); reproducir(); } else pausar();
    }, { threshold: .4 }).observe(visor);
  }
})();
