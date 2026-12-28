/* =====================================================================
   PRESENTACIONES DE PROYECTOS
   Cada sección de un proyecto puede tener un "tipo":

   - "feed"       Publicaciones en marcos de Instagram, en un muro de tres
                  columnas desfasadas que se mueven a distinta velocidad.
   - "escenario"  Publicaciones en marcos de Instagram que pasan en un
                  carrusel con profundidad. Admite capítulos.
   - "historias"  Carrusel en perspectiva con visor ampliable.
   - "carruseles" Carruseles de Instagram que se deslizan.
   - (sin tipo)   Galería normal (la pinta main.js).

   Encabezado de cada sección (opcional):
     encabezado: { ante: "texto a mano", linea1: "...", linea2: "..." }
     unidad: "publicaciones"  (se muestra con el número de piezas)
   ===================================================================== */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var limpiezas = [];

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function dos(n) { return String(n).padStart(2, '0'); }
  function icono(id, clase) { return '<svg class="' + (clase || 'ico') + '" aria-hidden="true"><use href="#' + id + '"/></svg>'; }

  /* ---------- Cuenta y avatar ---------- */
  function cuentaDe(p) {
    var c = p.cuenta || {};
    var nombre = c.nombre || p.titulo || '';
    var ini = c.iniciales || nombre.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase();
    return { nombre: nombre, iniciales: ini, color: c.color || '#1f4fe0', foto: c.foto || '' };
  }
  function avatar(cu, clase) {
    var dentro = cu.foto ? '<img src="' + esc(cu.foto) + '" alt="">' : esc(cu.iniciales);
    return '<span class="' + (clase || 'ig__avatar') + '" style="--c:' + esc(cu.color) + '" aria-hidden="true"><span>' + dentro + '</span></span>';
  }
  /* Cada pieza ampliable lleva su propio archivo, título y descripción.
     El visor lee solo estos datos, nunca "la primera imagen" de un marco. */
  function datos(x, desc, seccion, k) {
    return ' data-src="' + esc(x.src) + '" data-alt="' + esc(x.alt) + '" data-titulo="' + esc(x.titulo || '') + '"' +
      ' data-desc="' + esc(x.desc || desc || '') + '" data-seccion="' + esc(seccion || '') + '"' + (k != null ? ' data-k="' + k + '"' : '');
  }
  function imagen(x,portada) {
    return '<img '+Detalles.imagen(x.src,portada?'(max-width:980px) 39vw, 280px':undefined)+' src="' + esc(x.src) + '" alt="' + esc(x.alt) + '" loading="'+(portada?'eager':'lazy')+'" decoding="async">';
  }
  function hueco(x, slug) {
    return '<div class="hueco"><svg aria-hidden="true"><use href="#i-imagen"/></svg><span>Imagen pendiente</span><code>' +
      esc('assets/proyectos/' + slug + '/' + (x.archivo || '')) + '</code></div>';
  }

  /* ---------- Marco de publicación de Instagram ---------- */
  function cabeceraIG(cu) {
    return '<header class="ig__cab">' + avatar(cu) + '<span class="ig__nombre">' + esc(cu.nombre) + '</span>' + icono('i-ig-mas', 'ig__mas') + '</header>';
  }
  function accionesIG(medio) {
    return '<footer class="ig__acciones">' +
      '<button type="button" class="ig__like" aria-pressed="false" aria-label="Me gusta">' + icono('i-ig-corazon') + '</button>' +
      icono('i-ig-comentario') + icono('i-ig-enviar') +
      '<span class="ig__medio">' + (medio || '') + '</span>' +
      icono('i-ig-guardar') +
      '</footer>';
  }
  function postIG(x, p, cu, extra, d) {
    d = d || {};
    var media = x.src
      ? '<button type="button" class="pieza__btn ig__media"' + datos(x, d.desc, d.seccion, d.k) + ' aria-label="Ampliar: ' + esc(x.titulo || x.alt) + '">' + imagen(x,d.portada) + '</button>'
      : '<div class="ig__media">' + hueco(x, p.slug) + '</div>';
    return '<article class="ig"' + (extra || '') + '>' + cabeceraIG(cu) + media + accionesIG() + (d.seccion && x.titulo ? '<p class="ig__pie"><strong>'+esc(cu.nombre)+'</strong> '+esc(x.titulo)+'</p>' : '') + '</article>';
  }

  // La cabecera y la obra comparten una misma composición.
  function encabezado(s) {
    const e = s.encabezado || {};
    const trazo = '<svg class="gesto" viewBox="0 0 188 58" aria-hidden="true"><path pathLength="1" d="M5 21 Q65 4 105 21 T179 19 M156 12 L181 18 165 41"/></svg>';
    const accesos = s.temas ? '<div class="consultas">'+s.temas.map(t=>
      '<button type="button" data-oficio="'+t.inicio+'">'+esc(t.nombre)+'</button>'
    ).join('')+'</div>' : s.tipo==='escaparate' ? '<div class="oficio">'+s.parrilla.map((x,i)=>{
      const pieza=s.piezas.find(y=>y.src===x.src);
      return pieza ? '<button data-oficio="'+i+'">'+esc(pieza.etiqueta)+'</button>' : '';
    }).join('')+'</div>' : '';
    const temas = (s.carruseles || []).map((c,j)=>
      '<button type="button" aria-pressed="'+(j===0)+'" data-tema="'+j+'"><b>'+dos(j+1)+'</b><span>'+esc(c.titulo)+'</span>'+icono('i-flecha')+'</button>'
    ).join('');
    return '<header class="rotulo" data-aparece><h3>'+esc(e.linea1 || s.titulo)+
      (e.linea2?' <em>'+esc(e.linea2)+'</em>':'')+'</h3>'+
      (s.nota?'<p>'+esc(s.nota)+'</p>':'')+
      (s.tipo==='feed'&&!s.temas?trazo:'')+accesos+
      (temas?'<div class="temario" role="group" aria-label="Elegir carrusel">'+temas+'</div>':'')+'</header>';
  }

  // Pila de publicaciones. Los controles y el visor usan el mismo orden.
  function feed(s,p) {
    const cuenta=cuentaDe(p);
    const piezas=s.tipo==='escaparate'?s.parrilla.map(x=>s.piezas.find(y=>y.src===x.src)||x):s.piezas;
    return '<div class="edicion" data-edicion role="region" aria-roledescription="carrusel" aria-label="'+esc(s.titulo)+'">'+
      '<div class="pliegos" data-grupo>'+piezas.map((x,i)=>
        postIG(x,p,cuenta,' data-lugar="'+Math.min(i,3)+'"',{seccion:s.titulo,k:i})
      ).join('')+'</div>'+
      '<div class="hojeo"><button type="button" aria-label="Publicación anterior">'+icono('i-flecha','ico gira-izq')+'</button>'+
      '<span aria-live="polite"></span><button type="button" aria-label="Publicación siguiente">'+icono('i-flecha','ico gira-der')+'</button></div></div>';
  }

  function iniciarEdicion(el) {
    const pila=$('.pliegos',el), piezas=$$('.ig',pila), n=piezas.length;
    const accesos=$$('[data-oficio]',el.parentElement);
    accesos.forEach(b=>b.onclick=()=>ir(Number(b.dataset.oficio)));
    let actual=0, toque;
    function ir(k){
      actual=(k+n)%n;
      accesos.forEach((b,i)=>{
        const fin=b.closest('.consultas') ? Number(accesos[i+1]?.dataset.oficio ?? n) : Number(b.dataset.oficio)+1;
        b.setAttribute('aria-pressed',String(actual>=Number(b.dataset.oficio) && actual<fin));
      });
      piezas.forEach((pieza,i)=>{
        const lugar=(i-actual+n)%n;
        pieza.dataset.lugar=Math.min(lugar,3);
        pieza.setAttribute('aria-hidden',String(lugar!==0));
        $$('button',pieza).forEach(b=>b.tabIndex=lugar?-1:0);
      });
      $('.hojeo span',el).textContent=dos(actual+1)+' / '+dos(n);
    }
    const [prev,next]=$$('.hojeo button',el);
    prev.onclick=()=>ir(actual-1);
    next.onclick=()=>ir(actual+1);
    el.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      ir(actual+(e.key==='ArrowRight'?1:-1));
      if(pila.contains(e.target)) $('[data-lugar="0"] .ig__media',pila).focus({preventScroll:true});
    };
    pila.addEventListener('touchstart',e=>{toque=e.touches.length===1?e.touches[0]:null;},{passive:true});
    pila.ontouchcancel=()=>{toque=null;};
    pila.addEventListener('touchend',e=>{
      if(!toque)return;
      const fin=e.changedTouches[0], x=fin.clientX-toque.clientX, y=fin.clientY-toque.clientY;
      toque=null;
      if(Math.abs(x)>42 && Math.abs(x)>Math.abs(y)*1.4) ir(actual+(x<0?1:-1));
    },{passive:true});
    ir(0);
  }

  /* ---------- Escenario: carrusel con profundidad ---------- */
  function pista(piezas, p, cu, etiqueta, desc, sec) {
    return '<div class="escena">' +
      '<button type="button" class="escena__flecha escena__flecha--prev" data-paso="-1" aria-label="Publicación anterior">' + icono('i-flecha', 'ico gira-izq') + '</button>' +
      '<div class="escena__pista" data-grupo tabindex="0" aria-label="' + esc(etiqueta) + '">' +
        piezas.map(function (x, k) { return '<div class="escena__item">' + postIG(x, p, cu, ' style="--k:' + k + '"', { desc: desc, seccion: sec, k: k }) + '</div>'; }).join('') +
      '</div>' +
      '<button type="button" class="escena__flecha escena__flecha--next" data-paso="1" aria-label="Publicación siguiente">' + icono('i-flecha', 'ico gira-der') + '</button>' +
      '<p class="escena__puntos" aria-hidden="true">' + piezas.map(function (_, k) { return '<i' + (k === 0 ? ' class="on"' : '') + '></i>'; }).join('') + '</p>' +
    '</div>';
  }
  function escenario(s, p) {
    var cu = cuentaDe(p), id = 'esc-' + p.slug;
    var caps = s.capitulos || [{ titulo: s.titulo, piezas: s.piezas || [] }];
    var tabs = caps.length > 1 ? '<div class="capitulos" role="tablist" aria-label="Capítulos">' + caps.map(function (c, k) {
      return '<button type="button" role="tab" id="' + id + '-t' + k + '" aria-controls="' + id + '-p' + k + '" aria-selected="' + (k === 0) + '"' + (k ? ' tabindex="-1"' : '') + '>' +
        esc(c.titulo) + '<sup>' + c.piezas.length + '</sup></button>';
    }).join('') + '</div>' : '';
    return '<div class="escenario" data-escenario>' + tabs +
      caps.map(function (c, k) {
        return '<div class="escenario__panel" role="' + (caps.length > 1 ? 'tabpanel' : 'group') + '" id="' + id + '-p' + k + '"' +
          (caps.length > 1 ? ' aria-labelledby="' + id + '-t' + k + '"' : '') + (k ? ' hidden' : '') + '>' +
          (c.nota && caps.length > 1 ? '<p class="escenario__nota">' + esc(c.nota) + '</p>' : '') +
          pista(c.piezas, p, cu, c.titulo, c.nota || s.nota, (s.encabezado && s.encabezado.ante) || s.titulo) +
        '</div>';
      }).join('') +
    '</div>';
  }

  function iniciarEscena(esc_) {
    var tr = $('.escena__pista', esc_), items = $$('.escena__item', tr), puntos = $$('.escena__puntos i', esc_);
    var prev = $('[data-paso="-1"]', esc_), next = $('[data-paso="1"]', esc_), pend = false, actual = 0;
    function pintar() {
      pend = false;
      var r = tr.getBoundingClientRect(), centro = r.left + r.width / 2, mejor = 0, dmin = 1e9;
      var medidas=items.map(it=>it.getBoundingClientRect());
      items.forEach(function (it, k) {
        var ir = medidas[k], d = (ir.left + ir.width / 2 - centro) / ir.width, ad = Math.min(Math.abs(d), 2.2);
        if (Math.abs(d) < dmin) { dmin = Math.abs(d); mejor = k; }
        if (!reducir) {
          var g = it.firstElementChild;
          g.style.transform = 'perspective(1400px) rotateY(' + (Math.max(-1.6, Math.min(1.6, d)) * -22).toFixed(2) + 'deg) scale(' + (1 - ad * 0.14).toFixed(3) + ')';
          g.style.opacity = (1 - ad * 0.32).toFixed(3);
        }
        it.style.zIndex = String(100 - Math.round(ad * 10));
        it.classList.toggle('es-centro', Math.abs(d) < 0.5);
      });
      actual = mejor;
      puntos.forEach(function (pt, k) { pt.classList.toggle('on', k === actual); });
      prev.disabled = actual === 0; next.disabled = actual === items.length - 1;
    }
    function programar() { if (!pend) { pend = true; requestAnimationFrame(pintar); } }
    function ir(k) {
      var it = items[Math.max(0, Math.min(items.length - 1, k))];
      tr.scrollTo({ left: it.offsetLeft - (tr.clientWidth - it.offsetWidth) / 2, behavior: reducir ? 'auto' : 'smooth' });
    }
    tr.addEventListener('scroll', programar, { passive: true });
    addEventListener('resize', programar);
    limpiezas.push(function () { removeEventListener('resize', programar); });
    [prev, next].forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); ir(actual + Number(b.dataset.paso)); }); });
    tr.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); ir(actual + (e.key === 'ArrowRight' ? 1 : -1)); }
    });
    // Un clic en una publicación lateral la trae al centro en lugar de ampliarla.
    tr.addEventListener('click', function (e) {
      var it = e.target.closest('.escena__item');
      if (it && !it.classList.contains('es-centro')) { e.stopPropagation(); e.preventDefault(); ir(items.indexOf(it)); }
    }, true);
    esc_.__pintar = programar;
    programar();
  }

  function iniciarEscenario(el) {
    $$('.escena', el).forEach(iniciarEscena);
    var tabs = $$('[role="tab"]', el), panels = $$('.escenario__panel', el);
    function activar(k, foco) {
      tabs.forEach(function (t, i) { t.setAttribute('aria-selected', String(i === k)); t.tabIndex = i === k ? 0 : -1; });
      panels.forEach(function (pn, i) {
        pn.hidden = i !== k;
        if (i === k) {
          pn.classList.remove('entra'); void pn.offsetWidth; pn.classList.add('entra');
          var e = $('.escena', pn), tr = $('.escena__pista', pn);
          tr.scrollLeft = 0;
          if (e.__pintar) e.__pintar();
        }
      });
      if (foco) tabs[k].focus();
    }
    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { activar(k); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault(); e.stopPropagation();
          activar((k + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length, true);
        }
      });
    });
  }

  /* Historias: índice circular, archivos originales y visor común. */
  function historias(s) {
    var piezas=s.piezas.filter(function(x){return x.src;});
    if(!piezas.length) return '';
    return '<div class="perspectiva" data-historias role="region" aria-roledescription="carrusel" aria-label="Historias">'+
      '<div class="perspectiva__cab"><h3>Historias</h3><span>Desliza para explorar</span></div>'+
      '<div class="perspectiva__pista">'+piezas.map(function(x,k){
        return '<button type="button" class="relato" '+datos(x,'','Historias',k)+'>'+
          '<img alt="'+esc(x.alt)+'" draggable="false" loading="lazy" decoding="async" width="1080" height="1920" '+Detalles.imagen(x.src)+' src="'+esc(x.src)+'"></button>';
      }).join('')+'</div>'+
      '<div class="perspectiva__pie"><button aria-label="Historia anterior">←</button>'+
      '<div aria-live="polite" aria-atomic="true"><small></small><strong></strong></div>'+
      '<button aria-label="Historia siguiente">→</button></div></div>';
  }
  function iniciarHistorias(el) {
    var pista=$('.perspectiva__pista',el), fotos=$$('.relato',el), n=fotos.length;
    var actual=0, inicio=null, ignorar=false;
    function pintar(indice) {
      actual=(indice+n)%n;
      fotos.forEach(function(f,k){
        var d=(k-actual+n)%n;
        if(d>n/2) d-=n;
        var distancia=Math.abs(d), lado=Math.sign(d);
        f.style.setProperty('--lado',lado);
        f.style.setProperty('--lugar',lado*[0,.92,1.66,2.4][Math.min(distancia,3)]);
        f.style.setProperty('--escala',[1,.78,.59,.42][Math.min(distancia,3)]);
        f.style.zIndex=String(5-distancia);
        f.classList.toggle('central',!d);
        f.classList.toggle('lejos',distancia>2);
        f.tabIndex=d?-1:0;
        f.setAttribute('aria-hidden',String(distancia>2));
        f.setAttribute('aria-label',(d?'Seleccionar: ':'Ampliar: ')+f.dataset.titulo);
      });
      $('small',el).textContent=dos(actual+1)+' / '+dos(n);
      $('strong',el).textContent=fotos[actual].dataset.titulo;
    }
    function ampliar(){
      window.abrirVisorLista(fotos.map(function(f){return Object.assign({},f.dataset);}),actual,fotos[actual]);
    }
    fotos.forEach(function(f,k){
      f.onclick=function(e){
        if(ignorar && e.detail) return;
        if(k===actual) ampliar(); else pintar(k);
      };
    });
    $$('.perspectiva__pie button',el).forEach(function(b,i){b.onclick=function(){pintar(actual+(i?1:-1));};});
    el.addEventListener('keydown',function(e){
      if(e.key!=='ArrowLeft' && e.key!=='ArrowRight') return;
      e.preventDefault();
      pintar(actual+(e.key==='ArrowRight'?1:-1));
      if(pista.contains(e.target)) fotos[actual].focus({preventScroll:true});
    });
    pista.onpointerdown=function(e){
      if(!e.isPrimary || e.button!==0) return;
      inicio={x:e.clientX,y:e.clientY,id:e.pointerId};
      ignorar=false;
    };
    pista.onpointermove=function(e){
      if(!inicio || inicio.id!==e.pointerId) return;
      var dx=e.clientX-inicio.x;
      if(!ignorar && (Math.abs(dx)<7 || Math.abs(dx)<Math.abs(e.clientY-inicio.y))) return;
      ignorar=true;
      pista.setPointerCapture(e.pointerId);
      pista.classList.add('arrastrando');
      if(!reducir) pista.style.setProperty('--avance',Math.max(-90,Math.min(90,dx*.56))+'px');
    };
    function soltar(e){
      if(!inicio || inicio.id!==e.pointerId) return;
      var dx=e.clientX-inicio.x;
      pista.classList.remove('arrastrando');
      pista.style.removeProperty('--avance');
      if(ignorar && e.type==='pointerup' && Math.abs(dx)>30) pintar(actual+(dx<0?1:-1));
      inicio=null;
    }
    pista.onpointerup=pista.onpointercancel=soltar;
    pintar(0);
  }

  /* ---------- Carruseles de Instagram ---------- */
  function carruseles(s, p) {
    var cu = cuentaDe(p), sec = (s.encabezado && s.encabezado.ante) || s.titulo;
    return '<div class="series">'+s.carruseles.map(function(c,j){
      var n = c.piezas.length;
      return '<figure class="carrusel-pieza" ' + (j ? 'hidden' : '') + '>' +
        '<article class="ig ig--carrusel">' + cabeceraIG(cu) +
          '<div class="ig__media carrusel" data-carrusel>' +
            '<div class="carrusel__pista" data-grupo tabindex="0" aria-label="Carrusel: ' + esc(c.titulo) + '">' +
              c.piezas.map(function (x, k) {
                return x.src ? '<button type="button" class="pieza__btn carrusel__slide"' + datos(x, c.desc || s.nota, sec + ' · ' + c.titulo, k) + ' aria-label="Ampliar: ' + esc(x.titulo || x.alt) + '">' + imagen(x) + '</button>'
                             : '<div class="carrusel__slide">' + hueco(x, p.slug) + '</div>';
              }).join('') +
            '</div>' +
            '<span class="carrusel__num" aria-hidden="true"><b>1</b>/' + n + '</span>' +
            '<button type="button" class="carrusel__flecha carrusel__flecha--prev" data-desliza="-1" aria-label="Lámina anterior" hidden>' + icono('i-flecha', 'ico gira-izq') + '</button>' +
            '<button type="button" class="carrusel__flecha carrusel__flecha--next" data-desliza="1" aria-label="Lámina siguiente">' + icono('i-flecha', 'ico gira-der') + '</button>' +
          '</div>' +
          accionesIG('<span class="carrusel__puntos" aria-hidden="true">' + c.piezas.map(function (_, k) { return '<i' + (k === 0 ? ' class="on"' : '') + '></i>'; }).join('') + '</span>') +
        '</article>' +
        '<figcaption>'+esc(c.desc)+'</figcaption></figure>';
    }).join('')+'</div>';
  }
  function iniciarSeries(el){
    const piezas=$$('.carrusel-pieza',el);
    const temas=$$('[data-tema]',el.parentElement);
    temas.forEach((b,j)=>b.onclick=()=>{
      piezas.forEach((p,i)=>{
        p.hidden=i!==j;
        temas[i].setAttribute('aria-pressed',String(i===j));
      });
    });
  }

  function iniciarCarrusel(el) {
    var tr = $('.carrusel__pista', el), puntos = $$('.carrusel__puntos i', el.closest('.ig')), num = $('.carrusel__num b', el);
    var prev = $('[data-desliza="-1"]', el), next = $('[data-desliza="1"]', el), n = $$('.carrusel__slide', tr).length;
    function idx() { return Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth)); }
    function pintar() {
      var i = Math.min(n - 1, Math.max(0, idx()));
      puntos.forEach(function (p, k) { p.classList.toggle('on', k === i); });
      num.textContent = i + 1;
      prev.hidden = i === 0; next.hidden = i === n - 1;
    }
    function ir(d) { tr.scrollTo({ left: (idx() + d) * tr.clientWidth, behavior: reducir ? 'auto' : 'smooth' }); }
    tr.addEventListener('scroll', function () { requestAnimationFrame(pintar); }, { passive: true });
    [prev, next].forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); ir(Number(b.dataset.desliza)); }); });
    tr.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.stopPropagation(); e.preventDefault(); ir(e.key === 'ArrowRight' ? 1 : -1); }
    });
    pintar();
  }

  /* ---------- Abanico: piezas superpuestas que se abren ---------- */
  function abanico(s, p) {
    var cu = cuentaDe(p), n = s.piezas.length;
    return '<div class="abanico" data-grupo style="--n:' + n + '">' +
      s.piezas.map(function (x, k) { return postIG(x, p, cu, ' style="--i:' + k + ';--d:' + (k - (n - 1) / 2) + '"', { desc: s.nota, seccion: (s.encabezado && s.encabezado.ante) || s.titulo, k: k }); }).join('') +
    '</div>';
  }

  /* Busca la pieza original (con su título y descripción) a partir de su archivo. */
  function piezaPorSrc(p, src) {
    var hallada = null;
    (p.secciones || []).forEach(function (s) {
      var sec = (s.encabezado && s.encabezado.ante) || s.titulo;
      (s.piezas || []).forEach(function (x) { if (!hallada && x.src === src) hallada = Object.assign({ __desc: x.desc || s.nota, __sec: sec }, x); });
      (s.capitulos || []).forEach(function (c) { c.piezas.forEach(function (x) { if (!hallada && x.src === src) hallada = Object.assign({ __desc: x.desc || c.nota || s.nota, __sec: sec }, x); }); });
      (s.carruseles || []).forEach(function (c) { c.piezas.forEach(function (x) { if (!hallada && x.src === src) hallada = Object.assign({ __desc: x.desc || c.desc || s.nota, __sec: sec + ' · ' + c.titulo }, x); }); });
    });
    return hallada;
  }

  /* ---------- Collage de portada ---------- */
  function collage(p) {
    var cu = cuentaDe(p), lista = [p.portada].concat(p.collage || p.vistazo || []).filter(Boolean).slice(0, 5);
    var nombre = p.titulo || '';
    return '<div class="collage collage--' + lista.length + '" data-grupo>' +
      lista.map(function (src, k) {
        var x = piezaPorSrc(p, src) || { src: src, alt: 'Publicación de ' + nombre };
        return '<div class="collage__p" style="--k:' + k + '">' + postIG(x, p, cu, '', { portada:true, desc: x.__desc || p.resumen, seccion: x.__sec || nombre, k: k }) + '</div>';
      }).join('') +
    '</div>';
  }

  /* ---------- Facebook: portada completa con su foto de perfil ---------- */
  /* La portada se muestra entera, en su proporción original, y la foto de
     perfil se superpone como en la plataforma. */
  function facebook(s, p) {
    var sec = (s.encabezado && s.encabezado.ante) || s.titulo;
    var portada = s.piezas[0], perfil = s.piezas[1];
    var cu = cuentaDe(p);
    return '<div class="fbcaso" data-grupo>' +
      '<button type="button" class="pieza__btn fbcaso__portada"' + datos(portada, s.nota, sec, 0) + ' aria-label="Ampliar: ' + esc(portada.titulo) + '">' + imagen(portada) + '</button>' +
      '<div class="fbcaso__pie">' +
        (perfil ? '<button type="button" class="pieza__btn fbcaso__perfil"' + datos(perfil, s.nota, sec, 1) + ' aria-label="Ampliar: ' + esc(perfil.titulo) + '">' + imagen(perfil) + '</button>' : '') +
        '<div class="fbcaso__nombre"><strong>' + esc(p.titulo) + '</strong><span>' + esc(cu.descripcion || (p.cuenta && p.cuenta.descripcion) || 'Grupo juvenil cristiano') + '</span></div>' +
      '</div>' +
    '</div>';
  }

  /* ---------- Objetos: aplicaciones sobre fondo transparente ---------- */
  function objetos(s, p) {
    var sec = (s.encabezado && s.encabezado.ante) || s.titulo;
    return '<div class="objetos" data-grupo>' + s.piezas.map(function (x, k) {
      return '<figure class="objeto objeto--' + esc(x.formato || 'vertical') + '" style="--k:' + k + '">' +
        '<button type="button" class="pieza__btn objeto__img"' + datos(x, s.nota, sec, k) + ' aria-label="Ampliar: ' + esc(x.titulo || x.alt) + '">' + imagen(x) + '</button>' +
        '<figcaption><span class="objeto__num">' + String(k + 1).padStart(2, '0') + '</span><strong>' + esc(x.titulo) + '</strong>' + (x.desc ? '<span class="objeto__desc">' + esc(x.desc) + '</span>' : '') + '</figcaption>' +
      '</figure>';
    }).join('') + '</div>';
  }

  /* ---------- Videos: una tarjeta por video (ver videoteca.js) ---------- */
  function videoteca() { return window.Videoteca ? window.Videoteca.html() : ''; }


  /* Cada cartel conserva su orientación original. */
  function portadaVideos(p) {
    var V = (window.VIDEOS || []).filter(function (v) { return v.publicado !== false; });
    var n = V.length;
    return '<figure class="pila-videos" aria-label="' + n + (n === 1 ? ' video' : ' videos') + '">' +
      V.slice(0, 3).map(function (v, k) {
        return '<span class="pila-videos__p" style="--k:' + k + '"><img src="' + esc(v.posterPortada || v.poster) + '" alt="' + esc(v.titulo) + '" loading="eager" decoding="async"></span>';
      }).join('') +
      '<figcaption><span class="pila-videos__play" aria-hidden="true"></span><span>' + n + (n === 1 ? ' video' : ' videos') + '</span></figcaption>' +
    '</figure>';
  }

  /* ---------- Portada que abre un brandbook interactivo ---------- */
  /* Se activa con portadaEstilo: "brandbook" y el campo brandbook: { href, texto }. */
  function portalBrandbook(p) {
    var bb = p.brandbook || {};
    return '<a class="portal" href="' + esc(bb.href || '#') + '">' +
      '<span class="portal__marco"><img src="' + esc(p.portada) + '" alt="Portada del brandbook de ' + esc(p.titulo) + '" loading="lazy" decoding="async"></span>' +
      '<span class="portal__pie"><span class="portal__etq">Brandbook interactivo</span>' +
      '<span class="portal__accion">' + esc(bb.texto || 'Abrir brandbook') + ' ' + icono('i-flecha', 'ico') + '</span></span>' +
    '</a>';
  }

  /* ---------- Portada en columnas que suben y bajan ---------- */
  // Las piezas cambian de turno en cada posición sin cruzar los bordes.
  function columnas(p) {
    var cu = cuentaDe(p), lista = [p.portada].concat(p.collage || []).filter(Boolean);
    var nombre = p.titulo || '';
    var piezas = lista.map(function (src, k) {
      var x = piezaPorSrc(p, src) || { src: src, alt: 'Publicación de ' + nombre };
      return { x: x, k: k };
    });
    var a = piezas.filter(function (_, i) { return i % 2 === 0; }), b = piezas.filter(function (_, i) { return i % 2 === 1; });
    function col(items, clase) {
      return '<div class="columnas__col ' + clase + '">' + items.map(function (it, i) {
        return '<div class="columnas__p" style="grid-area:' + (i%2+1) + '/1">' +
          postIG(it.x, p, cu, '', { portada:true, desc: it.x.__desc || p.resumen, seccion: it.x.__sec || nombre, k: it.k }) + '</div>';
      }).join('') + '</div>';
    }
    return '<div class="columnas" data-grupo>' +
      '<i class="poste" aria-hidden="true"><i></i></i>' +
      '<div class="columnas__giro">' + col(a, 'columnas__col--sube') + col(b.length ? b : a, 'columnas__col--baja') + '</div>' +
    '</div>';
  }

  /* ---------- Pantalla: video enmarcado en la portada del caso ---------- */
  function pantalla(p) {
    var v = p.video || {};
    if (!v.src) return '';
    return '<figure class="pantalla">' +
      '<div class="pantalla__marco"><video src="' + esc(v.src) + '"' + (v.poster ? ' poster="' + esc(v.poster) + '"' : '') +
        ' controls playsinline preload="none" aria-label="' + esc(v.etiqueta || p.titulo) + '"></video></div>' +
      '<figcaption><span>' + esc(v.etiqueta || '') + '</span>' + (v.duracion ? '<span>' + esc(v.duracion) + '</span>' : '') + '</figcaption>' +
    '</figure>';
  }

  /* ---------- Cinta con los servicios de la marca ---------- */
  var TIJERAS = '<svg class="franja__ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.6 7.6 20 18M8.6 16.4 20 6"/></svg>';
  function cinta(p) {
    if (!p.cinta || !p.cinta.length) return '';
    var uno = p.cinta.map(function (t) { return '<span>' + esc(t) + '</span>' + TIJERAS; }).join('');
    return '<div class="franja" aria-hidden="true"><div class="franja__pista"><div>' + uno + '</div><div>' + uno + '</div></div></div>';
  }

  /* ---------- Interfaz pública ---------- */
  var TIPOS = { feed: feed, escenario: escenario, historias: historias, carruseles: carruseles, abanico: abanico, facebook: facebook, objetos: objetos, videoteca: videoteca, escaparate: feed };

  window.Presenta = {
    html: function (s, p) { var f = TIPOS[s.tipo]; return f ? f(s, p) : null; },
    encabezado: encabezado,
    collage: function (p) { return p.portadaEstilo === 'columnas' ? columnas(p) : p.portadaEstilo === 'pantalla' ? pantalla(p) : p.portadaEstilo === 'brandbook' ? portalBrandbook(p) : p.portadaEstilo === 'videos' ? portadaVideos(p) : collage(p); },
    cinta: cinta,
    postIG: function (x, p) { return postIG(x, p, cuentaDe(p)); },
    iniciar: function (raiz) {
      $$('[data-edicion]', raiz).forEach(iniciarEdicion);
      $$('[data-escenario]', raiz).forEach(iniciarEscenario);
      $$('[data-historias]', raiz).forEach(iniciarHistorias);
      $$('[data-carrusel]', raiz).forEach(iniciarCarrusel);
      $$('.series',raiz).forEach(iniciarSeries);
      if (window.Videoteca) $$('[data-videoteca]', raiz).forEach(window.Videoteca.iniciar);
      var aparecen = $$('[data-aparece]', raiz);
      if ('IntersectionObserver' in window && !reducir) {
        var io = new IntersectionObserver(function (en) {
          en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('visto'); io.unobserve(x.target); } });
        }, { root: raiz, rootMargin: '0px 0px -10% 0px', threshold: .05 });
        aparecen.forEach(function (a) { io.observe(a); });
        limpiezas.push(function () { io.disconnect(); });
      } else aparecen.forEach(function (a) { a.classList.add('visto'); });
      if (raiz.dataset.likes) return;
      raiz.dataset.likes = '1';
      raiz.addEventListener('click', function (e) {
        var like = e.target.closest('.ig__like');
        if (!like) return;
        e.stopPropagation();
        var on = like.getAttribute('aria-pressed') !== 'true';
        like.setAttribute('aria-pressed', String(on));
        like.classList.remove('late'); void like.offsetWidth; if (on) like.classList.add('late');
      });
    },
    detener: function () { limpiezas.forEach(function (f) { f(); }); limpiezas = []; },
    piezas: function (p) {
      var out = [];
      (p.secciones || []).forEach(function (s) {
        (s.piezas || []).forEach(function (x) { out.push(x); });
        (s.capitulos || []).forEach(function (c) { c.piezas.forEach(function (x) { out.push(x); }); });
        (s.carruseles || []).forEach(function (c) { c.piezas.forEach(function (x) { out.push(x); }); });
      });
      return out;
    }
  };
})();
