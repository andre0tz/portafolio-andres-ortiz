/* ==========================================================
   Genera las imágenes para compartir (1200 x 630, JPG) en
   assets/compartir/: una general y una por proyecto.
   Requiere Playwright. Uso: node herramientas/compartir/imagenes.js
   ========================================================== */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { RAIZ, proyectos } = require('./datos');

const SALIDA = path.join(RAIZ, 'assets/compartir');
const BASE = process.env.BASE_LOCAL || 'file://' + RAIZ;
const PLANTILLA = BASE + '/herramientas/compartir/tarjeta.html';

(async function () {
  require('fs').mkdirSync(SALIDA, { recursive: true });
  const navegador = await chromium.launch({executablePath: process.env.CHROMIUM});
  const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 } });

  // Pinta la tarjeta con un título, una disciplina y una o tres imágenes
  async function tarjeta(titulo, disciplina, imagenes, archivo, ancha) {
    await pagina.goto(PLANTILLA);
    await pagina.evaluate(function (d) {
      var t = document.getElementById('titulo');
      t.textContent = d.titulo;
      const colores = {'The Old Barber':'#ffda0a','Generación Diferente':'#ff8545','Ink House':'#ff8859','Nutrióloga Amparo Valdez':'#c1e977','Producción audiovisual':'#b48bff'};
      document.querySelector('.tarjeta').style.setProperty('--acento',colores[d.titulo]||'#54baff');
      t.classList.toggle('largo', d.titulo.length > 14);
      document.getElementById('disciplina').textContent = d.disciplina;
      var caja = document.getElementById('imagenes');
      caja.className = 'tarjeta__imagenes ' + (d.imagenes.length > 1 ? 'tres' : 'una') + (d.ancha ? ' ancha' : '');
      caja.innerHTML = d.imagenes.map(function (src) { return '<img src="' + src + '" alt="">'; }).join('');
    }, { titulo: titulo, disciplina: disciplina, imagenes: imagenes, ancha: ancha });
    await pagina.evaluate(function () { return Promise.all([document.fonts.ready].concat([].map.call(document.images, function (i) { return i.decode(); }))); });
    await pagina.screenshot({ path: path.join(SALIDA, archivo), type: 'jpeg', quality: 86 });
    console.log('Lista:', archivo);
  }

  const ruta = function (src) { return BASE + '/' + src; };

  // Imagen general del portafolio: tres proyectos destacados
  const destacados = proyectos.slice(0, 3).map(function (p) { return ruta(p.portada); });
  await tarjeta('Ideas claras, bien diseñadas', 'Branding · Redes sociales · Video', destacados, 'portafolio.jpg');

  // Una imagen por proyecto con su portada
  for (const p of proyectos) {
    const ancha = /pliego|poster|congreso|portada\.webp$/.test(p.portada);
    const piezas = p.collage ? [p.collage[0],p.portada,p.collage[1]] : [p.portada];
    await tarjeta(p.titulo, p.disciplina || '', piezas.map(ruta), p.slug + '.jpg', ancha);
  }
  await navegador.close();
})();
