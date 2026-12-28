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
    el.onpointerleave = clip.onended = el.onclick = detener;
  }
  const aplicaciones = {
    'the-old-barber': [['mockup-letrero','Letrero exterior'],['mockup-delantal','Delantal'],['mockup-productos','Productos'],['mockup-capa','Capa de barbería']],
    'generacion-diferente': [['cuaderno-1','Cuaderno'],['playeras','Playeras'],['gorra','Gorra'],['pin','Pin']]
  };
  function objetos(p) {
    if (!aplicaciones[p.slug]) return '';
    return '<section class="objetos-marca"><h3>Aplicaciones gráficas</h3><div data-grupo>'+aplicaciones[p.slug].map(([archivo,titulo])=>{
      const src='assets/proyectos/'+p.slug+'/'+archivo+'.webp';
      return '<button class="pieza__btn" data-src="'+src+'" data-titulo="'+titulo+'" data-seccion="Aplicaciones gráficas"><img loading="lazy" '+imagen(src)+' src="'+src+'" alt="'+titulo+'"></button>';
    }).join('')+'</div></section>';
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
    banner.onpointermove = e=>{
      if(e.pointerType!=='mouse'||reducir.matches) return;
      const r=banner.getBoundingClientRect();
      banner.style.setProperty('--mx', ((e.clientX-r.left)/r.width-.5)*14+'px');
      banner.style.setProperty('--my', ((e.clientY-r.top)/r.height-.5)*10+'px');
    };
    banner.onpointerleave = ()=>{banner.style.removeProperty('--mx');banner.style.removeProperty('--my');};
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
    return dibujar(raiz);
  }
  return {ahorrar,imagen,video,objetos,vistas,iniciar,dibujar};
})();
