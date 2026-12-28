/* =====================================================================
   PORTAFOLIO ANDRES ORTIZ · comportamiento
   Tema, navegación, secciones por servicio, casos de proyecto, contacto
   y modo de pendientes (index.html?pendientes).
   ===================================================================== */
(function () {
  'use strict';

  var PERFIL = window.PERFIL || {};
  var raizDoc = document.documentElement;
  var verBorradores = /[?&](borrador|pendientes)\b/.test(location.search);
  if (verBorradores) raizDoc.classList.add('ver-borradores');
  var TODOS = window.PROYECTOS || [];
  var PROYECTOS = TODOS.filter(function (p) { return p.publicado !== false || verBorradores; });
  var EXPERIENCIA = window.EXPERIENCIA || [];
  var FORMACION = window.FORMACION || [];
  var SERVICIOS = window.SERVICIOS || [];
  var VIDEOS = (window.VIDEOS || []).filter(function (v) { return v.publicado !== false || verBorradores; });
  var RELACIONES = window.RELACIONES || {};
  var raiz = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reducirMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function titulo(p) { return p.titulo || p.tituloProvisional || 'Proyecto sin nombre'; }
  function porSlug(slug) { return PROYECTOS.findIndex(function (p) { return p.slug === slug; }); }
  function numero(i) { return String(i + 1).padStart(2, '0'); }
  function vacio(v) { return v == null || v === '' || (Array.isArray(v) && v.length === 0); }
  function guardar(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var aviso = $('#aviso'), avisoTimer;
  function avisar(texto) {
    aviso.textContent = texto;
    aviso.classList.add('visible');
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(function () { aviso.classList.remove('visible'); }, 2400);
  }

  /* ---------- Tema ---------- */
  var btnTema = $('#tema');
  function pintarTema() {
    document.querySelector('meta[name=theme-color]').content = raiz.dataset.theme === 'oscuro' ? '#000000' : '#ffffff';
    var oscuro = raiz.dataset.theme === 'oscuro';
    btnTema.setAttribute('aria-label', oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }
  btnTema.addEventListener('click', function () {
    if (!reducirMovimiento && document.startViewTransition) {
      document.startViewTransition(cambiarTema);
    } else cambiarTema();
  });
  function cambiarTema() {
    raiz.dataset.theme = raiz.dataset.theme === 'oscuro' ? 'claro' : 'oscuro';
    guardar('tema', raiz.dataset.theme);
    pintarTema();
  }
  pintarTema();
  /* ---------- Navegación ---------- */
  var nav = $('#nav'), menu = $('#menu'), hamb = $('#hamburguesa');
  var actualizarOndas;
  function alScroll() {
    nav.classList.toggle('nav--solida', window.scrollY > 12);
    if(actualizarOndas) actualizarOndas();
  }
  window.addEventListener('scroll', alScroll, { passive: true });
  alScroll();

  function cerrarMenu() {
    menu.classList.remove('abierto');
    hamb.setAttribute('aria-expanded', 'false');
    hamb.setAttribute('aria-label', 'Abrir menú');
  }
  hamb.addEventListener('click', function () {
    var abierto = menu.classList.toggle('abierto');
    hamb.setAttribute('aria-expanded', String(abierto));
    hamb.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    if (abierto) { var a = $('a', menu); if (a) a.focus(); }
  });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', cerrarMenu); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) { cerrarMenu(); hamb.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (menu.classList.contains('abierto') && !nav.contains(e.target)) cerrarMenu();
  });

  // Marca en el menú la sección visible (se llama después de pintar los servicios)
  function vigilarSecciones() {
    if (!('IntersectionObserver' in window)) return;
    var enlaces = $$('[data-seccion]', menu);
    var ioSeccion = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        enlaces.forEach(function (a) { a.classList.toggle('activo', a.dataset.seccion === en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['inicio', 'proyectos', 'sobre-mi', 'contacto'].forEach(function (id) {
      var s = document.getElementById(id); if (s) ioSeccion.observe(s);
    });
  }

  /* ---------- Perfil ---------- */
  $$('[data-perfil]').forEach(function (el) {
    var v = PERFIL[el.dataset.perfil];
    if (!vacio(v)) el.textContent = v;
  });
  if (PERFIL.correo) $$('[data-perfil-href="mailto"]').forEach(function (a) { a.href = 'mailto:' + PERFIL.correo; });
  if (PERFIL.telefono) $$('[data-perfil-href="tel"]').forEach(function (a) { a.href = 'tel:' + PERFIL.telefono; });
  $('#anio').textContent = new Date().getFullYear();

  if (PERFIL.cv) { var cv = $('#btnCV'); cv.href = PERFIL.cv; cv.setAttribute('download', ''); cv.hidden = false; }
  var tabs = $$('#pestanas button');
  var paneles = $('#paneles');
  function indicador(tab) {
    var barra = $('#pestanas');
    barra.style.setProperty('--y',tab.offsetTop+'px');
    barra.style.setProperty('--x',tab.offsetLeft+'px');
    barra.style.setProperty('--w',tab.offsetWidth+'px');
  }
  function actualizarIndicador(){ indicador($('#pestanas [aria-selected=true]')); }
  document.fonts.ready.then(actualizarIndicador);
  window.addEventListener('resize',actualizarIndicador);
  actualizarIndicador();
  function ocultarSalida(el) {
    el.hidden=true;
    el.inert=false;
    el.classList.remove('salida');
  }
  function activar(tab) {
    $$('.salida',paneles).forEach(ocultarSalida);
    var saliente = $('#paneles [role=tabpanel]:not([hidden])');
    var entrante = document.getElementById(tab.getAttribute('aria-controls'));
    if (saliente===entrante) return;
    var alto = paneles.getBoundingClientRect().height;
    var direccion = tabs.indexOf(tab)>tabs.indexOf($('#pestanas [aria-selected=true]')) ? 1 : -1;
    paneles.getAnimations({subtree:true}).forEach(function(a){a.cancel();});
    tabs.forEach(function(t){
      t.setAttribute('aria-selected',String(t===tab));
      t.tabIndex=t===tab?0:-1;
      document.getElementById(t.getAttribute('aria-controls')).hidden=t!==tab;
    });
    indicador(tab);
    if(reducirMovimiento) return;
    saliente.inert=true;
    saliente.classList.add('salida');
    saliente.hidden=false;
    var fin = paneles.getBoundingClientRect().height;
    var anim = saliente.animate([{opacity:1},{opacity:0,transform:'translateX('+(-direccion*68)+'px) scale(.94)',filter:'blur(5px)'}],{duration:225,fill:'forwards'});
    anim.onfinish=function(){if(saliente.classList.contains('salida')) ocultarSalida(saliente); anim.cancel();};
    paneles.animate([{height:alto+'px',overflow:'clip'},{height:fin+'px',overflow:'clip'}],{duration:540,easing:'cubic-bezier(.22,.78,.18,1)'});
    Array.from(entrante.children).concat($$('button, #listaTrayectoria>li, .bio>*, .recortes img, #competencias details, #formacion span, #formacion b',entrante)).forEach(function(el,i){
      el.animate([{opacity:0,transform:'translateX('+(direccion*64)+'px) scale(.95)',filter:'blur(4px)'},{opacity:1,transform:'none'}],
        {duration:480,delay:145+Math.min(i,9)*43,easing:'ease-out',fill:'backwards'});
    });
  }
  tabs.forEach(function (tab, i) {
    tab.onclick = function () { activar(tab); };
    tab.onkeydown = function (ev) {
      var destino = {ArrowLeft:i+tabs.length-1, ArrowRight:i+1, Home:0, End:tabs.length-1}[ev.key];
      if (destino == null) return;
      ev.preventDefault();
      var otro = tabs[destino % tabs.length];
      activar(otro);
      otro.focus();
    };
  });
  $('#competencias').innerHTML = PERFIL.habilidades.map(function (grupo,i) {
    return '<details name="competencia" '+ (i ? '' : 'open') +'><summary>'+esc(grupo.grupo)+'</summary><ul>'+
      grupo.lista.map(function (x) { return '<li>'+esc(x)+'</li>'; }).join('')+'</ul></details>';
  }).join('');
  var usos = {
    Illustrator:['Ai','Logotipos y gráficos vectoriales'],
    Photoshop:['Ps','Retoque y composición de imágenes'],
    Affinity:['Af','Diseño gráfico y edición de imágenes'],
    Lightroom:['Lr','Revelado y color fotográfico'],
    Canva:['Ca','Plantillas y piezas para redes'],
    'Premiere Pro':['Pr','Edición de video'],
    CapCut:['Cc','Montaje de reels y subtítulos']
  };
  PERFIL.herramientas.forEach(function (app, i) {
    var datos = usos[app.nombre] || [app.nombre.slice(0,2),app.nombre];
    var btn = document.createElement('button');
    btn.innerHTML = '<b aria-hidden="true">'+esc(datos[0])+'</b>'+esc(app.nombre);
    $('.apps').appendChild(btn);
    btn.setAttribute('aria-pressed','false');
    btn.onclick = function () {
      $$('.apps button').forEach(function (b) { b.setAttribute('aria-pressed',String(btn===b)); });
      if(!reducirMovimiento) $('b',btn).animate([{transform:'scale(.86)'},{transform:'translateY(-7px) rotate(8deg)'},{transform:'translateY(-5px) rotate(-6deg)'}],330);
      $('#uso').textContent = datos[1]+(app.nivel ? ' · '+app.nivel : '');
    };
    if (!i) btn.click();
  });
  if (FORMACION.length) {
    var fo = $('#formacion');
    $('ul', fo).innerHTML = FORMACION.map(function (f) {
      return '<li><b>' + esc(f.titulo) + '</b><span>' + esc(f.lugar) + '</span><span class="mono">' + esc(f.periodo) + '</span>' +
        (f.estado ? '<span class="formacion__estado">' + esc(f.estado) + '</span>' : '') + '</li>';
    }).join('');

  }

  /* ---------- Trayectoria ---------- */
  var tray = $('#listaTrayectoria');
  if (tray && EXPERIENCIA.length) {
    tray.innerHTML = EXPERIENCIA.map(function (x, k) {
      var enlace = x.proyecto && porSlug(x.proyecto) > -1
        ? '<a class="tray__enlace" href="#caso/' + esc(x.proyecto) + '">Ver proyecto <svg aria-hidden="true"><use href="#i-flecha"/></svg></a>' : '';
      return '<li><details name="empleo"><summary><span>'+esc(x.periodo)+'</span><strong>'+esc(x.empresa)+
        '</strong><span>'+esc(x.puesto)+'</span></summary><ul>' +
        x.tareas.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ul>'+enlace+'</details></li>';
    }).join('');
  }
  var redes = PERFIL.redes || {}, nombresRedes = { instagram: 'Instagram', behance: 'Behance', linkedin: 'LinkedIn' };
  var htmlRedes = Object.keys(redes).filter(function (k) { return redes[k]; }).map(function (k) {
    return '<a href="' + esc(redes[k]) + '" target="_blank" rel="noopener">' + esc(nombresRedes[k] || k) + '</a>';
  }).join('');
  if (htmlRedes) { var r = $('#perfiles'); r.innerHTML = htmlRedes; r.hidden = false; }

  /* ---------- Secciones por servicio ---------- */
  var contServicios = $('#servicios');
  function mini(src) { var m = window.MINIATURAS && window.MINIATURAS[src]; return m ? m.src : src; }

  function portadaHTML(src, pos) {
    // La portada usa la versión de 900 px en pantallas chicas y la original en las grandes
    var m = window.MINIATURAS && window.MINIATURAS[src];
    var fuentes = m && m.ancho >= 900 ? ' srcset="' + esc(m.src) + ' ' + m.ancho + 'w, ' + esc(src) + ' ' + m.original + 'w" sizes="(max-width:760px) 100vw, 50vw"' : '';
    return '<div class="obra__portada"><img src="' + esc(src) + '"' + fuentes + ' alt="" loading="lazy" decoding="async"' + (pos ? ' style="object-position:' + esc(pos) + '"' : '') + '></div>';
  }

  // Piezas complementarias para las portadas de redes y del reel.
  var muestras = {
    'generacion-diferente': ['post-1','post-3'],
    'the-old-barber': ['post-1','post-4'],
    'ink-house': ['apps-1','carrusel-dali-1'],
    'blefaroplastia-pachuca': ['publicacion-1','publicacion-5'],
    'nutriologa-amparo-valdez': ['publicacion-2','publicacion-4'],
  };
  function tarjeta(p) {
    var video=p.slug==='videos';
    var enlace='#caso/'+p.slug;
    var foto=p.portada;
    var texto=p.brandbook ? 'Branding · Redes sociales' : video ? 'Reels · Animación tipográfica' : 'Redes sociales';
    var extras=muestras[p.slug];
    var imagenes = extras ? [extras[0], null, extras[1]].map(function (nombre) {
      var ruta = nombre ? 'assets/proyectos/' + p.slug + '/' + nombre + '.webp' : foto;
      return '<img loading="lazy" decoding="async" alt="" src="' + esc(mini(ruta)) + '" '+Detalles.miniatura(ruta)+'>';
    }).join('') : '';
    var visual=extras ? '<div class="muestras">'+imagenes+'</div>' : portadaHTML(foto);
    if(video){
      visual='<div class="cine">'+VIDEOS.slice(0,2).map(function(v){return '<img src="'+esc(v.poster)+'" '+Detalles.miniatura(v.poster)+' alt="" loading="lazy">';}).join('')+'</div>'+
        '<video class="avance" muted playsinline loop preload="none" aria-hidden="true" src="assets/ligeros/'+esc(VIDEOS[0].slug)+'-clip.mp4"></video><button class="play" aria-label="Vista previa de producción audiovisual" aria-pressed="false">▶︎</button>';
    }
    return '<article class="obra" data-grupo-obra="'+esc(p.servicio)+(p.brandbook?' branding':'')+'" data-slug="'+esc(p.slug)+'">'+visual+
      '<div class="ficha-obra"><h3><a class="obra__enlace" href="' + esc(enlace) + '">' + esc(titulo(p)) +
      '</a></h3><span>' + esc(texto) + '</span><svg aria-hidden="true"><use href="#i-flecha"/></svg></div></article>';
  }

  var cliente = $('#cliente');
  var secuencia=['ink-house','the-old-barber','generacion-diferente','blefaroplastia-pachuca','videos','nutriologa-amparo-valdez'];
  var catalogo=PROYECTOS.filter(function(p){return p.slug!=='videos'||VIDEOS.length;});
  catalogo.sort(function(a,b){return secuencia.indexOf(a.slug)-secuencia.indexOf(b.slug);});
  contServicios.innerHTML=catalogo.map(tarjeta).join('');
  var fichas=$$('.obra',contServicios);
  fichas.forEach(function(el){
    cliente.add(new Option($('h3',el).textContent,el.dataset.slug));
    var v = $('video',el);
    if (!v) return;
    var play = $('.play', el);
    function pausa() {
      v.pause();
      play.setAttribute('aria-pressed','false');
      play.textContent='▶︎';
    }
    function iniciar() {
      pausarVideos();
      v.muted=true;
      v.play().then(function(){
        if (!v.paused) { play.setAttribute('aria-pressed','true'); play.textContent='Ⅱ'; }
      }).catch(pausa);
    }
    play.onclick=function(){ if (v.paused) iniciar(); else pausa(); };
    v.onpause=pausa;
    el.onpointerenter=function(e){
      if(e.pointerType==='mouse' && !reducirMovimiento && !Detalles.ahorrar()) iniciar();
    };
    el.onpointerleave=function(e){ if(e.pointerType==='mouse') pausa(); };
    if ('IntersectionObserver' in window) new IntersectionObserver(function(entries){
      if (!entries[0].isIntersecting) pausa();
    }).observe(el);
  });
  document.addEventListener('visibilitychange',function(){if(document.hidden) pausarVideos();});
  function pausarVideos(){ $$('.avance').forEach(function(v){v.pause();}); }
  var curva='cubic-bezier(.18,.8,.22,1)';
  function medirTarjetas(){
    return fichas.map(function(f){
      return f.hidden ? null : {x:f.offsetLeft,y:f.offsetTop,w:f.offsetWidth,h:f.offsetHeight};
    });
  }
  function reorganizar(antes){
    var despues=medirTarjetas();
    fichas.forEach(function(f,i){
      var a=antes[i], b=despues[i];
      if(!b && a){
        var copia=f.cloneNode(true);
        copia.hidden=false;
        copia.inert=true;
        copia.querySelectorAll('video').forEach(function(v){v.remove();});
        Object.assign(copia.style,{position:'absolute',left:a.x+'px',top:a.y+'px',width:a.w+'px',height:a.h+'px',gridColumn:'auto',pointerEvents:'none'});
        contServicios.append(copia);
        copia.animate([{opacity:.85},{opacity:0,transform:'scale(.83)'}],{duration:220,easing:curva}).onfinish=function(){copia.remove();};
      }else if(b){
        var inicio=a ? {transform:'translate('+(a.x-b.x)+'px,'+(a.y-b.y)+'px) scale('+a.w/b.w+','+a.h/b.h+')'} : {opacity:0,transform:'translateY(26px) scale(.9)'};
        f.animate([inicio,{transform:'none',opacity:1}],{id:'filtro',duration:480,delay:a?0:40+i*36,fill:'backwards',easing:curva});
      }
    });
  }
  function moverFiltro(){
    var barra=$('.categorias nav'), activo=$('[aria-current=true]',barra);
    var medidas=[activo?.offsetLeft,activo?.offsetTop,activo?.offsetWidth,activo?.offsetHeight];
    ['x','y','w','h'].forEach((k,i)=>barra.style.setProperty('--'+k,(medidas[i]||0)+'px'));
  }
  window.addEventListener('resize',moverFiltro);
  document.fonts.ready.then(moverFiltro);
  var gestoPerfil;
  paneles.addEventListener('touchstart',function(e){
    gestoPerfil=e.touches.length===1 && !e.target.closest('a,button,input') ? e.touches[0] : null;
  },{passive:true});
  paneles.addEventListener('touchend',function(e){
    if(!gestoPerfil) return;
    var dx=e.changedTouches[0].clientX-gestoPerfil.clientX, dy=e.changedTouches[0].clientY-gestoPerfil.clientY;
    gestoPerfil=null;
    var destino=tabs.indexOf($('#pestanas [aria-selected=true]'))+(dx<0?1:-1);
    if(Math.abs(dx)>60 && Math.abs(dx)>2*Math.abs(dy) && tabs[destino]) activar(tabs[destino]);
  });
  function iniciarMovimiento(){
    var nombre=$('#nombre'), hero=$('.inicio');
    nombre.onpointerenter=function(){
      $$('#nombre span span').forEach(function(letra,i){
        letra.animate([{translate:'0 0'},{translate:'0 -.12em',rotate:'5deg',color:'var(--azul)'},{translate:'0 0'}],{duration:420,delay:i*33,easing:curva});
      });
    };
    hero.onpointermove=function(e){
      if(e.pointerType==='mouse') hero.style.setProperty('--dx', (e.clientX/innerWidth-.5)*22+'px');
    };
    var ondas=new Set(), pendiente=false;
    var vistaOndas=new IntersectionObserver(function(entradas){
      entradas.forEach(function(e){
        e.target.classList.toggle('en-pausa',!e.isIntersecting);
        if(e.isIntersecting) ondas.add(e.target); else ondas.delete(e.target);
      });
    },{rootMargin:'60px'});
    $$('.formas i,.ondas i').forEach(el=>vistaOndas.observe(el));
    function mover(){
      pendiente=false;
      if(caso.open || document.hidden) return;
      var pares=Array.from(new Set(Array.from(ondas, el=>el.parentElement)));
      var datos=pares.map(el=>el.getBoundingClientRect());
      pares.forEach(function(par,k){
        var r=datos[k], centro=r.top+r.height/2-innerHeight/2;
        Array.from(par.children).forEach(function(el,i){
          el.style.setProperty('--dy',Math.max(-24,Math.min(24,centro*(i ? .052 : -.036))).toFixed(1)+'px');
        });
      });
    }
    actualizarOndas=function(){
      if(!pendiente && ondas.size && !caso.open){pendiente=true; requestAnimationFrame(mover);}
    };
    var primera=new IntersectionObserver(function(entradas){
      entradas.filter(function(en){return en.isIntersecting;}).forEach(function(en,i){
        primera.unobserve(en.target);
        en.target.animate([{opacity:0,translate:'0 36px',scale:'.96'},{opacity:1,translate:'0 0',scale:'1'}],{duration:690,delay:i*64,easing:curva,fill:'backwards'});
      });
    });
    fichas.concat($$('.perfil-nav,.contacto__grid')).forEach(function(el){primera.observe(el);});
    fichas.forEach(function(f){
      f.onpointermove=function(e){
        if(e.pointerType!=='mouse') return;
        var r=f._limites || (f._limites=f.getBoundingClientRect());
        f.style.rotate='y '+((e.clientX-r.left)/r.width-.5)*9+'deg';
      };
      f.onpointerleave=function(){f._limites=null;f.style.rotate='none';};
    });
  }
  var interior;
  function revelarInterior(cuerpo){
    interior?.disconnect();
    interior=new IntersectionObserver(function(items){
      items.filter(function(x){return x.isIntersecting;}).forEach(function(x,i){
        interior.unobserve(x.target);
        x.target.animate([{opacity:0,translate:'0 42px',scale:'.96'},{opacity:1,translate:'0 0',scale:'1'}],{duration:640,delay:Math.min(i,5)*65,easing:curva,fill:'backwards'});
      });
    },{root:cuerpo});
    $$('.zona-relatos,.vt__tarjeta,.contactar',cuerpo).forEach(function(el){interior.observe(el);});
  }

  function filtrar(hash, mover) {
    var grupo = hash.slice(1);
    if (grupo==='herramientas' || grupo==='trayectoria' || grupo==='formacion') {
      activar(tabs[grupo==='herramientas'?1:grupo==='formacion'?3:2]);
      $('#sobre-mi').scrollIntoView();
      return;
    }
    if (grupo!=='proyectos' && grupo!=='marca' && !SERVICIOS.some(function(s){return s.id===grupo;})) return;
    if(grupo!=='marca') cliente.value='';
    pausarVideos();
    $$('.categorias a').forEach(function(a){a.setAttribute('aria-current',String(a.hash===hash));});
    var animar=!reducirMovimiento && mover;
    if(animar) {
      $$('.obra[inert]', contServicios).forEach(function(copia){copia.remove();});
      fichas.forEach(function(f){f.getAnimations().filter(a=>a.id==='filtro').forEach(a=>a.cancel());});
    }
    var antes=animar ? medirTarjetas() : null;
    var altoAnterior=animar ? contServicios.offsetHeight : 0;
    var visibles=fichas.filter(function(el){
      el.hidden=grupo==='marca' ? el.dataset.slug!==cliente.value : grupo!=='proyectos' && !el.dataset.grupoObra.split(' ').includes(grupo);
      return !el.hidden;
    });
    contServicios.dataset.cantidad=visibles.length;
    visibles.forEach(function(el,i){
      el.style.setProperty('--columnas',visibles.length===6 ? [5,3,4,3,5,4][i] : visibles.length===5 ? [7,5,4,4,4][i] : 12/visibles.length);
    });
    if(animar){
      reorganizar(antes);
      var delta=altoAnterior-contServicios.offsetHeight;
      if(delta) $$('#sobre-mi,#contacto,.pie').forEach(function(el){
        el.animate([{translate:'0 '+delta+'px'},{translate:'0 0'}],{duration:420,easing:curva});
      });
    }
    moverFiltro();
    $('#cuenta').textContent=visibles.length+' proyectos';
    if(mover && Math.abs($('#proyectos').getBoundingClientRect().top-90)>90) $('#proyectos').scrollIntoView();
  }
  cliente.onchange=function(){
    var hash=cliente.value ? '#marca' : '#proyectos';
    history.replaceState(null,'',cliente.value ? '#marca/'+cliente.value : hash);
    filtrar(hash,true);
  };
  function desdeFiltro(){
    if(location.hash.startsWith('#marca/')){
      cliente.value=location.hash.slice(7);
      filtrar(cliente.value ? '#marca' : '#proyectos',true);
    }else filtrar(location.hash,true);
  }
  window.addEventListener('hashchange',desdeFiltro);
  $$('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(){ if(location.hash===a.hash) filtrar(a.hash,true); });
  });
  filtrar('#proyectos',false);
  desdeFiltro();
  vigilarSecciones();

  /* ---------- Caso de proyecto ---------- */
  var caso = $('#caso'), cuerpo = $('#casoCuerpo'), actual = -1, origen = null;

  function piezaHTML(p, slug, desc, seccion) {
    var ruta = 'assets/proyectos/' + slug + '/' + (p.archivo || '');
    var f = 'f-' + (p.formato || 'cuadrado');
    var esVideo = p.tipo === 'video';
    if (p.src) {
      if (esVideo) {
        return '<figure class="pieza ' + f + '"><video src="' + esc(p.src) + '"' + (p.poster ? ' poster="' + esc(p.poster) + '"' : '') +
          ' controls playsinline preload="none" aria-label="' + esc(p.alt) + '"></video></figure>';
      }
      return '<figure class="pieza ' + f + (p.contener ? ' pieza--contener' : '') + '"><button type="button" class="pieza__btn" data-src="' + esc(p.src) + '" data-alt="' + esc(p.alt) +
        '" data-titulo="' + esc(p.titulo || '') + '" data-desc="' + esc(p.desc || desc || '') + '" data-seccion="' + esc(seccion || '') + '" aria-label="Ampliar: ' + esc(p.titulo || p.alt) + '">' +
        '<img src="' + esc(p.src) + '" alt="' + esc(p.alt) + '" loading="lazy" decoding="async"></button></figure>';
    }
    return '<figure class="pieza ' + f + '"><div class="hueco' + (esVideo ? ' hueco--video' : '') + '">' +
      '<svg aria-hidden="true"><use href="' + (esVideo ? '#i-play' : '#i-imagen') + '"/></svg>' +
      '<span>' + (esVideo ? 'Video pendiente' : 'Imagen pendiente') + '</span><code>' + esc(ruta) + '</code></div>' +
      '<figcaption class="sr-only">' + esc(p.alt) + ' (pendiente)</figcaption></figure>';
  }

  function ficha(titulo, valor) {
    if (vacio(valor)) return '';
    var cont = Array.isArray(valor)
      ? '<ul>' + valor.map(function (v) { return '<li>' + esc(v) + '</li>'; }).join('') + '</ul>'
      : esc(valor);
    return '<div class="ficha"><dt>' + esc(titulo) + '</dt><dd>' + cont + '</dd></div>';
  }

  function faltantes(p) {
    var f = [];
    // El proyecto Videos solo agrupa videos; cada uno trae su propia ficha
    if (p.portadaEstilo === 'videos') return f;
    if (!p.titulo) f.push('nombre del proyecto');
    if (!RELACIONES[p.relacion]) f.push('tipo de relación (cliente, profesional, colaboración...)');
    if (!p.contexto) f.push('contexto');
    if (!p.objetivo) f.push('objetivo');
    if (!p.participacion) f.push('tu participación');
    if (!p.concepto) f.push('concepto creativo');
    if (vacio(p.decisiones)) f.push('decisiones de diseño');
    if (vacio(p.entregables)) f.push('entregables');
    if (!p.portada) f.push('portada de la tarjeta');
    var piezas = (window.Presenta ? window.Presenta.piezas(p) : []).filter(function (x) { return !x.src; }).length;
    if (piezas) f.push(piezas + (piezas === 1 ? ' pieza' : ' piezas') + ' sin imagen o video');
    return f;
  }

  function casoHTML(i) {
    var p = PROYECTOS[i];
    var rel = RELACIONES[p.relacion];
    var fuerte = ['conceptual', 'personal', 'colaboracion'].indexOf(p.relacion) > -1;
    var servicio = SERVICIOS.filter(function (sv) { return sv.id === p.servicio; })[0];

    var breve = {
      'generacion-diferente':'Diseñé una identidad para este grupo juvenil cristiano y la llevé a Facebook e Instagram para anunciar sus encuentros.',
      'the-old-barber':'Diseñé el monograma y las redes de esta barbería conceptual con fotos de cortes y caligrafía clásica.',
      'ink-house':'Diseñé campañas de temporada y piezas para presentar dos nuevos servicios de la agencia en redes.',
      'blefaroplastia-pachuca':'Convertí dudas sobre la cirugía de párpados en publicaciones e historias para explicar el procedimiento a posibles pacientes.',
      'nutriologa-amparo-valdez':'Combiné fotografías y textos breves para presentar la consulta de nutrición y aclarar mitos sobre alimentación.',
      'videos':'Edité un reel de identidad visual y una introducción para un congreso con animación tipográfica.'
    };
    var visual = (p.portada && window.Presenta) ? '<div class="caso__visual">' + window.Presenta.collage(p) + '</div>' : '';
    var paleta = p.paleta ? ' paleta-hero' : ' t-' + esc(p.tono) + ' obra--tipo';
    var html = '<header class="caso__cabeza' + paleta + (visual ? ' con-visual' : '') + (p.portadaEstilo ? ' portada-' + esc(p.portadaEstilo) : '') + '">' +
      (p.fondoBanner ? '<div class="caso__fondo" aria-hidden="true"><img src="' + esc(p.fondoBanner) + '" alt="" decoding="async"></div>' : '') +
      '<div class="caso__hero">' +
        '<div class="caso__textos">' +
          '<div class="caso__chips">' +
            (rel ? '<span class="chip' + (fuerte ? ' chip--fuerte' : '') + '">' + esc(rel) + '</span>' : '<span class="chip-pendiente">Relación pendiente</span>') +
            (servicio ? '<span class="chip">' + esc(p.brandbook ? 'Branding · Redes sociales' : servicio.nombre) + '</span>' : '') +
          '</div>' +
          (p.publicado === false ? '<p class="caso__aviso-borrador mono">Borrador: no se muestra al público</p>' : '') +
          '<h2 class="caso__titulo" id="casoTitulo">' + (p.tituloFirma && p.titulo && p.titulo.slice(-p.tituloFirma.length) === p.tituloFirma
            ? esc(p.titulo.slice(0, -p.tituloFirma.length).trim()) + ' <span class="caso__firma">' + esc(p.tituloFirma) + '</span>'
            : esc(titulo(p))) + '</h2>' +
          '<p class="caso__resumen">' + esc(breve[p.slug] || p.resumen) + '</p>' +
          (p.brandbook ? '<nav class="atajos" aria-label="Apartados de la marca"><a class="caso__brandbook" href="'+esc(p.brandbook.href)+'">Brandbook interactivo <svg aria-hidden="true"><use href="#i-flecha"/></svg></a><button data-salto="redes">Redes sociales ↓</button>' + (p.secciones.some(function(s){return s.tipo==='historias';})?'<button data-salto="historias">Historias ↓</button>':'') + '</nav>' : '') +
        '</div>' + visual +
      '</div>' +
      '<span class="caso__explora" aria-hidden="true">Explora el proyecto <svg><use href="#i-abajo"/></svg></span>' +
    '</header>';


    var fichas = ficha('Concepto creativo', p.concepto) + ficha('Entregables', p.entregables);
    var falta = faltantes(p);
    if (fichas || (falta.length && raiz.classList.contains('ver-pendientes'))) {
      html += '<section class="caso__seccion caso__seccion--fichas" aria-label="Más sobre el proyecto">' +
        (fichas ? '<dl class="fichas">' + fichas + '</dl>' : '') +
        (falta.length ? '<p class="nota-pendiente">Pendiente en este proyecto: ' + esc(falta.join(', ')) + '.</p>' : '') +
      '</section>';
    }

    function cabecera(s) {
      return window.Presenta ? window.Presenta.encabezado(s) :
        '<div class="bloque__cab"><h3 class="bloque__titulo">' + esc(s.titulo) + '</h3></div>';
    }
    if(p.brandbook) html+='<div class="puente" data-parte="redes">De la identidad a las redes <span aria-hidden="true"><svg><use href="#i-abajo"/></svg></span></div>';
    var relatos='', secciones=p.secciones || [];
    secciones.forEach(function (s) {
      var especial = window.Presenta && window.Presenta.html(s, p);
      if (s.tipo==='historias' && especial) {
        relatos+='<section class="zona-relatos" data-parte="historias">'+especial+'</section>';
        return;
      }
      if (s.tipo==='feed'||s.tipo==='escaparate') especial=Detalles.vistas(s,especial,esc);
      if (especial) {
        html += '<section class="caso__seccion caso__seccion--' + esc(s.tipo) + '">' + cabecera(s) + especial + '</section>';
        return;
      }
      var normales = s.piezas.filter(function (x) { return x.formato !== 'ancho'; }).length;
      var historias = s.piezas.every(function (x) { return x.formato === 'historia'; });
      var cols = s.columnas ? 'c' + s.columnas + ' amplia' : (historias && normales >= 4) ? 'c4' : 'c' + Math.max(1, Math.min(normales, 3)) + (normales === 0 ? ' solo-ancho' : '');
      html += '<section class="caso__seccion">' + cabecera(s) +
        '<div class="galeria ' + cols + '" data-grupo>' + s.piezas.map(function (x) { return piezaHTML(x, p.slug, s.nota, (s.encabezado && s.encabezado.ante) || s.titulo); }).join('') + '</div>' +
      '</section>';
    });

    var decs = (p.decisiones || []).filter(function (d) { return d && (d.titulo || typeof d === 'string'); });
    if (decs.length && p.encabezadoDecisiones) {
      html += '<section class="caso__seccion caso__seccion--decisiones">' +
        cabecera({ encabezado: p.encabezadoDecisiones }) +
        (decs.length ? '<div class="decisiones">' + decs.map(function (d) {
          if (typeof d === 'string') d = { titulo: d, texto: '' };
          return '<article class="decision" data-aparece><h4>' + esc(d.titulo) + '</h4>' + (d.texto ? '<p>' + esc(d.texto) + '</p>' : '') + '</article>';
        }).join('') + '</div>' : '') +
      '</section>';
    }

    if (!vacio(p.proceso)) {
      html += '<section class="caso__seccion"><div class="bloque__cab"><h3 class="bloque__titulo">Proceso</h3></div>' +
        '<div class="galeria c3">' + p.proceso.map(function (x) { return piezaHTML(x, p.slug); }).join('') + '</div></section>';
    }

    html += relatos;
    var asunto = 'Consulta sobre '+titulo(p);
    var texto = p.brandbook ? 'Quiero crear mi marca' : p.slug==='videos' ? 'Quiero un video' : 'Quiero contenido para mis redes';
    html += '<div class="contactar"><a class="btn principal" href="mailto:'+esc(PERFIL.correo)+'?subject='+encodeURIComponent(asunto)+'">'+texto+' <svg aria-hidden="true"><use href="#i-flecha"/></svg></a><button class="compartir">Compartir proyecto</button></div>';
    return '<div class="caso__lienzo' + (p.paleta ? ' paleta-' + esc(p.paleta) : '') + '" data-titulos="' + esc(p.estiloTitulos || 'contorno') + '"' + (p.acento && !p.paleta ? ' style="--proy:' + esc(p.acento) + '"' : '') + '>' + html + '</div>';
  }

  Detalles.dibujar(document);
  var limpiarDibujo;
  function mostrar(i) {
    if(limpiarDibujo) limpiarDibujo();
    if(visorAbierto()) cerrarVisor();
    var anterior=actual;
    actual = (i + PROYECTOS.length) % PROYECTOS.length;
    if (window.Presenta) window.Presenta.detener();
    var destino=window.__subproyecto;
    var conVideo=destino && PROYECTOS[actual].slug==='videos';
    if(!conVideo) window.__subproyecto=null;

    cuerpo.innerHTML = casoHTML(actual);
    if(anterior!==-1) cuerpo.scrollTop=0;
    if(!reducirMovimiento && anterior!==-1) {
      cuerpo.firstElementChild.animate([{opacity:0,translate:'0 16px'},{opacity:1,translate:'0 0'}],{duration:330,easing:curva});
    }
    if (window.Presenta) window.Presenta.iniciar(cuerpo);
    limpiarDibujo = Detalles.iniciar(cuerpo,PROYECTOS[actual]);

    if(!reducirMovimiento) revelarInterior(cuerpo);
    // Si se pidió un video concreto (#caso/videos/slug), videoteca.js actualiza el enlace al abrirlo
    if (!conVideo) history.replaceState({ficha:true}, '', '#caso/' + PROYECTOS[actual].slug);
    var vista=cuerpo.firstElementChild;
    requestAnimationFrame(function(){
      if(!vista.isConnected || conVideo) return;

      if(destino) salto(destino);
    });
  }
  function salto(parte){
    var seccion=$$('[data-parte]',cuerpo).find(function(el){return el.dataset.parte===parte;});
    if (!seccion) return;
    seccion.scrollIntoView({block:'start',behavior:'instant'});
    history.replaceState({ficha:true},'','#caso/'+PROYECTOS[actual].slug+'/'+parte);

  }

  // Preparar la vista antes del clic cuando hay intención de abrir una obra.
  var carga, solicitud=0;
  function prepararCaso(){
    if(carga) return carga;
    document.fonts.load('400 32px Anton');
    document.fonts.load('400 32px "Great Vibes"');
    var css = document.createElement('link');
    css.rel='stylesheet';
    css.href='assets/css/casos.css?v=fluido10';
    var estilos = new Promise(function(resolve,reject){
      css.onload=resolve;
      css.onerror=reject;
      document.querySelector('link[href*="galeria.css"]').before(css);
    });
    carga=Promise.all([estilos,import('./presentaciones.js?v=fluido10'),import('./videoteca.js?v=fluido10')]);
    carga.catch(function(){css.remove();carga=null;});
    return carga;
  }
  ['pointerover','focusin','pointerdown'].forEach(function(evento){
    contServicios.addEventListener(evento,function(e){
      if(e.target.closest('.obra') && !Detalles.ahorrar()) prepararCaso();
    },{passive:true});
  });
  async function abrir(i, desde) {
    var turno=++solicitud;
    try{await prepararCaso();}catch(e){avisar('No se pudo cargar el proyecto. Intenta de nuevo.');return;}
    if(turno!==solicitud) return;
    pausarVideos();
    if(!caso.open && !history.state?.ficha){
      var destino=desde ? '#caso/'+PROYECTOS[i].slug : location.hash;
      history.replaceState(null,'','#inicio');
      history.pushState({ficha:true},'',destino || '#caso/'+PROYECTOS[i].slug);
    }
    origen = desde || document.activeElement;
    mostrar(i);
    if (!caso.open) {
      if (typeof caso.showModal === 'function') caso.showModal(); else caso.setAttribute('open', '');
      raiz.style.overflow = 'hidden';
    }
    cuerpo.scrollTop=0;
    $('#casoVolver').focus({preventScroll:true});
    if(!reducirMovimiento){
      caso.animate([{opacity:0,transform:'translateY(16px) scale(.98)'},{opacity:1,transform:'none'}],{duration:330,easing:curva});
    }
  }

  function inicio(){
    history.replaceState(null,'','#inicio');
    window.scrollTo({top:0,behavior:'instant'});
    $('#inicio').focus({preventScroll:true});
  }
  function cerrar() {
    if(!caso.open || caso.classList.contains('cerrando')) return;
    if(reducirMovimiento){ caso.close(); return; }
    caso.classList.add('cerrando');
    var salida=caso.animate([{opacity:1},{opacity:0,transform:'translateY(24px) scale(.975)'}],{duration:210,easing:'ease-in',fill:'forwards'});
    salida.onfinish=function(){caso.close();salida.cancel();};
  }
  caso.addEventListener('close', function () {
    if(limpiarDibujo) limpiarDibujo();
    interior?.disconnect();
    caso.classList.remove('cerrando');
    if (visorAbierto()) cerrarVisor();
    if (window.Presenta) window.Presenta.detener();
    raiz.style.overflow = '';
    cuerpo.innerHTML = '';
    if(origen && origen.closest('.obra,.tray__enlace')){
      history.replaceState(null,'',location.pathname+location.search);
      origen.focus({preventScroll:true});
    } else inicio();
    origen=null;
    actual = -1;
  });
  window.addEventListener('pageshow',function(e){
    if(e.persisted && caso.open) caso.close();
    else if(!location.hash || location.hash==='#inicio') window.scrollTo({top:0,behavior:'instant'});
  });
  /* ---------- Visor de piezas ---------- */
  /* Cada pieza ampliable declara sus datos (data-src, data-titulo, data-desc,
     data-seccion, data-k). El visor solo usa esos datos: así nunca muestra
     una foto de perfil, una portada u otra imagen que viva en el mismo marco. */
  var visor = $('#visor'), visorImg = $('#visorImg'), visorLista = [], visorPos = 0, visorOrigen = null;
  function visorAbierto() { return !visor.hidden; }
  var progreso = $('.progreso',visor), pausaHistoria = $('button',progreso);
  var reloj, pausado;
  function sincronizar() {
    if(!reloj) return;
    if(pausado || document.hidden) reloj.pause(); else reloj.play();
    pausaHistoria.textContent = pausado ? '▷' : 'Ⅱ';
    pausaHistoria.setAttribute('aria-label', pausado ? 'Reproducir historias' : 'Pausar historias');
  }
  pausaHistoria.onclick = function(){pausado=!pausado;sincronizar();};
  document.addEventListener('visibilitychange', sincronizar);
  function temporizar(){
    if(reloj) reloj.cancel();
    reloj=null;
    if(progreso.hidden) return;
    var barras = $('div',progreso);
    barras.innerHTML = visorLista.map(function(_,k){return '<span><i style="transform:scaleX('+(k<visorPos?1:0)+')"></i></span>';}).join('');
    reloj = $$('i',barras)[visorPos].animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:7000,fill:'both'});
    reloj.onfinish=function(e){
      if(reloj!==e.target || visor.hidden) return;
      if(visorPos+1===visorLista.length) cerrarVisor(); else moverVisor(1);
    };
    sincronizar();
  }
  function pintarVisor() {
    var it = visorLista[visorPos];
    visor.classList.remove('cambia'); void visor.offsetWidth; visor.classList.add('cambia');
    if(reloj) reloj.cancel();
    reloj=null;
    visorImg.onload=temporizar;
    visorImg.src = Detalles.ahorrar() && window.ANCHOS[it.src] ? it.src.replace('proyectos/','ligeros/') : it.src;
    visorImg.alt = it.alt || it.titulo || '';
    $('#visorSeccion').textContent = it.seccion || '';
    $('#visorTitulo').textContent = it.titulo || it.alt || '';
    $('#visorDesc').textContent = it.desc || '';
    $('#visorDesc').hidden = !it.desc;
    var multiple = visorLista.length > 1;
    $('#visorPrev').hidden = $('#visorNext').hidden = !multiple;
    var minis = $('#visorMinis');
    minis.hidden = !multiple || !progreso.hidden;
    $$('button', minis).forEach(function (b, k) {
      if (k === visorPos) { b.setAttribute('aria-current', 'true'); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reducirMovimiento ? 'auto' : 'smooth' }); }
      else b.removeAttribute('aria-current');
    });
  }
  function abrirVisorLista(lista, pos, origen) {
    visorLista = lista.filter(function (x) { return x && x.src; });
    if (!visorLista.length) return;
    visorPos = Math.max(0, Math.min(visorLista.length - 1, pos || 0)); visorOrigen = origen || null;
    progreso.hidden = !origen?.closest('[data-historias]');
    visor.classList.toggle('vertical', !progreso.hidden);
    pausado = reducirMovimiento;
    $('#visorMinis').innerHTML = progreso.hidden ? visorLista.map(function (x, k) {
      return '<button type="button" data-v="' + k + '" aria-label="Ver: ' + esc(x.titulo || x.alt || ('pieza ' + (k + 1))) + '"><img src="' + esc(mini(x.src)) + '" '+Detalles.imagen(x.src,'72px')+' alt="" loading="lazy" decoding="async"></button>';
    }).join('') : '';
    cuerpo.inert=true;
    visor.hidden = false;
    pintarVisor();
    $('#visorCerrar').focus();
  }
  window.abrirVisorLista = abrirVisorLista;
  function abrirVisor(btn) {
    var grupo = btn.closest('[data-grupo]') || btn.parentNode;
    // Las copias decorativas (marcadas con inert) no entran al visor.
    var botones = $$('[data-src]', grupo).filter(function (b) { return b.dataset.src && !b.closest('[inert]'); });
    if (botones.length && botones.every(function (b) { return b.dataset.k != null; })) {
      botones.sort(function (a, b) { return Number(a.dataset.k) - Number(b.dataset.k); });
    }
    abrirVisorLista(botones.map(function (b) { return Object.assign({}, b.dataset); }), botones.indexOf(btn), btn);
  }
  function cerrarVisor() {
    visorImg.onload=null;
    if(reloj) reloj.cancel();
    reloj=null;
    cuerpo.inert=false;
    visor.hidden = true;
    visorImg.removeAttribute('src');
    $('#visorMinis').innerHTML = '';
    if (visorOrigen) visorOrigen.focus();
  }
  function moverVisor(d) { visorPos = (visorPos + d + visorLista.length) % visorLista.length; pintarVisor(); }
  $('#visorMinis').addEventListener('click', function (e) {
    var b = e.target.closest('[data-v]'); if (!b) return;
    visorPos = Number(b.dataset.v); pintarVisor();
  });
  var toque;
  visorImg.addEventListener('touchcancel',function(){toque=null;});
  visorImg.addEventListener('touchstart',function(e){toque=e.touches.length===1 ? e.touches[0] : null;},{passive:true});
  $('#visorImg').addEventListener('touchend',function(e){
    if(!toque) return;
    var final=e.changedTouches[0], dx=final.clientX-toque.clientX;
    var dy=final.clientY-toque.clientY;
    if(dy>74 && dy>Math.abs(dx)*1.4) cerrarVisor();
    else if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5) moverVisor(dx<0?1:-1);
    toque=null;
  });
  $('#visorCerrar').addEventListener('click', cerrarVisor);
  $('#visorPrev').addEventListener('click', function () { moverVisor(-1); });
  $('#visorNext').addEventListener('click', function () { moverVisor(1); });
  visor.addEventListener('click', function (e) { if (e.target === visor || e.target === $('.visor__escena', visor)) cerrarVisor(); });
  caso.addEventListener('cancel', function (e) { e.preventDefault(); if (visorAbierto()) cerrarVisor(); else cerrar(); });
  // Esc con el visor abierto cierra solo el visor, nunca el proyecto.
  caso.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && visorAbierto()) { e.preventDefault(); e.stopPropagation(); cerrarVisor(); }
  }, true);

  caso.addEventListener('click', function (e) {
    if (visorAbierto()) return;
    if (e.target === caso) cerrar();
    if(e.target.closest('.caso__brandbook') && !e.ctrlKey && !e.metaKey && !e.shiftKey){
      history.replaceState({ficha:true,manual:true},'',location.href);
    }
    var z = e.target.closest('.pieza__btn');
    if (z && z.dataset.src) { e.preventDefault(); abrirVisor(z); return; }
    var enlace=e.target.closest('[data-salto]');
    if(enlace) salto(enlace.dataset.salto);
  });
  caso.addEventListener('keydown', function (e) {
    if (visorAbierto()) {
      if (e.key === 'ArrowRight') { e.preventDefault(); moverVisor(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); moverVisor(-1); }
      if (e.key === 'Tab') {
        var f = $$('button', visor).filter(function(b){return b.getClientRects().length;}), i = f.indexOf(document.activeElement);
        e.preventDefault(); f.at((i + (e.shiftKey ? -1 : 1) + f.length) % f.length).focus();
      }
      return;
    }
  });
  $('#cerrarCaso').onclick=cerrar;
  $('#casoVolver').addEventListener('click', cerrar);

  contServicios.addEventListener('click', function (e) {
    var a = e.target.closest('.obra__enlace'); if (!a) return;
    if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    var obra = a.closest('.obra');
    abrir(porSlug(obra.dataset.slug), a);
  });

  tray.addEventListener('click',function(e){
    var enlace=e.target.closest('.tray__enlace');
    if(!enlace || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    abrir(porSlug(enlace.hash.slice(6)),enlace);
  });
  function desdeHash() {
    // #caso/proyecto o #caso/videos/video. Los enlaces #caso/video y #video/video
    // de cuando un video era proyecto propio abren su tarjeta dentro de Videos.
    var m = location.hash.match(/^#(caso|video)\/([\w-]+)(?:\/([\w-]+))?/);
    if (!m) { solicitud++; if(caso.open) cerrar(); return; }
    var slug = m[2], sub = m[3];
    if (m[1] === 'video' || (PROYECTOS.every(function (p) { return p.slug !== slug; }) && VIDEOS.some(function(v){return v.slug===slug;}))) { sub = slug; slug = 'videos'; }
    var i = PROYECTOS.findIndex(function (p) { return p.slug === slug; });
    if (i < 0) return;
    if (sub) window.__subproyecto = sub;
    if (caso.open) mostrar(i); else abrir(i);
  }
  window.addEventListener('hashchange', desdeHash);
  desdeHash();

  if(!reducirMovimiento) iniciarMovimiento();
  /* ---------- Aparición al hacer scroll ---------- */
  var revelar = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reducirMovimiento) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visto'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    revelar.forEach(function (el) { io.observe(el); });
  } else {
    revelar.forEach(function (el) { el.classList.add('visto'); });
  }

  /* Portada: arranca cuando las fuentes están listas para no ver saltos */
  function arrancar() { requestAnimationFrame(function () { document.body.classList.add('listo'); }); }
  if (document.fonts && document.fonts.ready) {
    var hecho = false, una = function () { if (!hecho) { hecho = true; arrancar(); } };
    document.fonts.ready.then(una); setTimeout(una, 900);
  } else arrancar();

  /* ---------- Modo pendientes (index.html?pendientes) ---------- */
  if (raiz.classList.contains('ver-pendientes')) {
    var lista = [];
    if (!PERFIL.foto) lista.push('Foto para la portada (PERFIL.foto)');
    if (!PERFIL.ubicacion) lista.push('Ubicación (PERFIL.ubicacion), opcional');
    if (!PERFIL.cv) lista.push('CV en PDF (PERFIL.cv), opcional');
    if (!Object.keys(redes).some(function (k) { return redes[k]; })) lista.push('Enlaces a redes o Behance (PERFIL.redes)');
    TODOS.filter(function (p) { return p.publicado === false; }).forEach(function (p) {
      lista.push('Borrador oculto al público: ' + titulo(p) + ' (cambia publicado a true para mostrarlo)');
    });
    PROYECTOS.forEach(function (p) {
      var f = faltantes(p); if (f.length) lista.push('<b>' + esc(titulo(p)) + ':</b> ' + esc(f.join(', ')));
    });
    var panel = document.createElement('aside');
    panel.className = 'panel-pendientes';
    panel.setAttribute('aria-label', 'Datos pendientes');
    panel.innerHTML = '<button type="button" aria-label="Ocultar lista">×</button><h2>Pendientes (' + lista.length + ')</h2><ul><li>' +
      lista.map(function (x) { return x.indexOf('<b>') === 0 ? x : esc(x); }).join('</li><li>') + '</li></ul>';
    $('button', panel).addEventListener('click', function () { panel.remove(); });
    document.body.appendChild(panel);
  }
})();
