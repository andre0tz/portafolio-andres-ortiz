window.Detalles = (function () {
  'use strict';
  const reducir = matchMedia('(prefers-reduced-motion: reduce)');
  function ahorrar() {
    const red = navigator.connection;
    return !!red && (red.saveData || /2g|3g/.test(red.effectiveType));
  }
  function imagen(src, tam = 'auto, (max-width: 700px) 46vw, 320px') {
    const ancho = window.ANCHOS[src];
    if (!ancho) return '';
    const ligera = src.replace('proyectos/', 'ligeros/');
    return ' sizes="'+tam+'" srcset="'+ligera+' 480w'+(ahorrar() ? '' : ', '+src+' '+ancho+'w')+'"';
  }
  function video(v) {
    return ahorrar() || Math.min(innerWidth,innerHeight) <= 540 ? 'assets/ligeros/'+v.slug+'.mp4' : v.src;
  }
  function avance(el, v) {
    const clip = document.createElement('video');
    clip.muted = clip.playsInline = true;
    clip.className = 'fragmento';
    clip.setAttribute('aria-hidden','true');
    el.append(clip);
    function detener() {
      clip.pause();
      clip.classList.remove('activo');
    }
    el.onpointerenter = e => {
      if (e.pointerType !== 'mouse' || reducir.matches || ahorrar() || el.closest('.abierta')) return;
      if (!clip.src) clip.src = 'assets/ligeros/'+v.slug+'-clip.mp4';
      clip.currentTime = 0;
      clip.play().catch(detener);
    };
    clip.onplaying = () => clip.classList.toggle('activo', !clip.paused);
    el.onpointerleave = clip.onended = clip.onpause = el.onclick = detener;
  }
  function miniatura(src) {
    const previa=src.replace('assets/', 'assets/previas/');
    return 'sizes="(max-width:700px) 19vw, 190px" srcset="'+previa+' 240w'+(ahorrar()?'':', '+src.replace('proyectos/',window.ANCHOS[src]?'ligeros/':'proyectos/')+' 480w')+'"';
  }
  function vistas(s, html, escapar) {
    const grilla = s.piezas.map((x,k) => x.src ?
      '<button class="pieza__btn" data-k="'+k+'" data-src="'+escapar(x.src)+'" data-seccion="Publicaciones" data-alt="'+escapar(x.alt)+'" data-titulo="'+escapar(x.titulo)+'" data-desc="'+escapar(x.desc||s.nota)+'"><img loading="lazy" '+imagen(x.src)+' src="'+escapar(x.src)+'" alt="'+escapar(x.alt||x.titulo)+'"></button>' : '').join('');
    return '<div class="vistas"><div role="group" aria-label="Vista de Instagram"><button aria-pressed="true">Publicaciones</button><button aria-pressed="false">Cuadrícula</button></div><div>'+html+'</div><div hidden class="mosaico" data-grupo>'+grilla+'</div></div>';
  }
  function dibujar(raiz) {
    if (reducir.matches || !window.IntersectionObserver) return;
    const io = new IntersectionObserver(entradas => entradas.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add('dibujado');io.unobserve(e.target);}
    }));
    raiz.querySelectorAll('.categorias h2,.perspectiva__cab h3,.caso__titulo,.contactar svg,.botones svg,.puente span').forEach(el=>io.observe(el));
    return ()=>io.disconnect();
  }
  function iniciar(raiz,p) {
    raiz.querySelectorAll('.vistas').forEach(v=>{
      const [grupo,feed,cuadros] = v.children;
      Array.from(grupo.children).forEach((b,i)=> b.onclick=()=>{
        feed.hidden = !!i;
        cuadros.hidden = !i;
        for (const btn of grupo.children) btn.setAttribute('aria-pressed', String(btn===b));
        if (!i) raiz.dispatchEvent(new Event('scroll'));
      });
    });
    const banner = raiz.querySelector('.caso__cabeza');
    let fotograma=0, puntero;
    banner.onpointermove = e=>{
      if(e.pointerType!=='mouse'||reducir.matches) return;
      puntero=e;
      if(!fotograma) fotograma=requestAnimationFrame(mover);
    };
    function mover(){
      fotograma=0;
      const e=puntero;
      if(e.pointerType!=='mouse'||reducir.matches) return;
      const r=banner.getBoundingClientRect();
      banner.style.setProperty('--mx', ((e.clientX-r.left)/r.width-.5)*14+'px');
      banner.style.setProperty('--my', ((e.clientY-r.top)/r.height-.5)*10+'px');
    };
    banner.onpointerleave = ()=>{cancelAnimationFrame(fotograma);fotograma=0;banner.style.removeProperty('--mx');banner.style.removeProperty('--my');};
    const videos = window.VIDEOS.filter(v=>v.publicado!==false);
    ['.pila-videos__p','.vt__mini'].forEach(sel=>raiz.querySelectorAll(sel).forEach((el,i)=>{if(videos[i]) avance(el,videos[i]);}));
    const compartir = raiz.querySelector('.compartir');
    compartir.onclick = async ()=>{
      const url = new URL('p/'+p.slug+'/',location.href).href;
      try {
        if (navigator.share) await navigator.share({title:p.titulo,url});
        else {
          await navigator.clipboard.writeText(url);
          compartir.textContent='Enlace copiado ✓';
          setTimeout(()=>compartir.textContent='Compartir proyecto',2500);
        }
      } catch(e) {if(e.name!=='AbortError') prompt('Copia el enlace del proyecto',url);}
    };
    const limpiar = dibujar(raiz);
    const observador=new IntersectionObserver(entradas=>{
      for (const {target,isIntersecting} of entradas) {
        target.classList.toggle('en-pausa',!isIntersecting);
        if(!isIntersecting && target.matches('video')) target.pause();
      }
    },{root:raiz});
    raiz.querySelectorAll('.caso__cabeza,.vitrina,.franja').forEach(el=>observador.observe(el));
    // El reproductor completo se inserta al abrir una pieza.
    function vigilar(e){if(e.target.matches('video')) observador.observe(e.target);}
    raiz.addEventListener('play',vigilar,true);
    function detener(){
      if(document.hidden) raiz.querySelectorAll('video').forEach(v=>v.pause());
    }
    document.addEventListener('visibilitychange',detener);
    return ()=>{
      limpiar?.();
      cancelAnimationFrame(fotograma);
      observador.disconnect();
      raiz.removeEventListener('play',vigilar,true);
      document.removeEventListener('visibilitychange',detener);
      raiz.querySelectorAll('video').forEach(v=>{v.pause();v.removeAttribute('src');v.load();});
    };
  }
  return {ahorrar,imagen,video,miniatura,vistas,iniciar,dibujar};
})();
