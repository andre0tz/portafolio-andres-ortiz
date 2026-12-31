'use strict';
const $=s=>document.querySelector(s);
const sections=[...document.querySelectorAll('main section')];
const number=n=>String(n).padStart(2,'0');
const menu=$('dialog');
sections.forEach((section,i)=>{
  const text=number(i)+' / '+section.dataset.nav;
  const link=document.createElement('a');
  link.href='#'+section.id;
  link.innerHTML='<span class="etiqueta">'+number(i)+'</span>'+section.dataset.nav;
  link.onclick=()=>menu.close();
  $('nav').append(link);
  if(i){
    const label=document.createElement('span');
    label.textContent=text;
    label.className='num';
    section.querySelector('h2').before(label);
  }
});
$('#abrir').onclick=()=>menu.showModal();
$('#cerrar').onclick=()=>menu.close();
menu.onclick=e=>{if(e.clientX<menu.getBoundingClientRect().left)menu.close()};
function progress(){
  const index=scrollY+innerHeight>=document.documentElement.scrollHeight-2?sections.length-1:sections.reduce((i,s,k)=>s.getBoundingClientRect().top<innerHeight*.4?k:i,0);
  $('#actual').textContent=number(index)+' / '+sections[index].dataset.nav;
  $('#avance').style.width=100*scrollY/(document.documentElement.scrollHeight-innerHeight)+'%';
}
addEventListener('scroll',progress,{passive:true});
addEventListener('resize',progress);
progress();

function group(id,apply){
  const buttons=[...$(id).querySelectorAll('button')];
  function select(i){
    buttons.forEach((btn,k)=>btn.setAttribute('aria-pressed',k===i));
    apply(i);
  }
  buttons.forEach((btn,i)=>btn.onclick=()=>select(i));
  select(0);
}
group('#rasgos',i=>{
  $('#detalle').textContent=['Dos destellos diagonales dejan pasar la luz en los cristales. Es el detalle más pequeño que conviene vigilar al reducir el símbolo.','El espacio blanco entre el bigote y la barba abre la sonrisa. La curva bajo el nombre repite ese gesto.','Los mechones se encadenan en ondas anchas. Sus remates redondos enlazan el rostro con las letras.'][i];
  $('#lupa').style.clipPath=['ellipse(30% 15% at 61% 47%)','ellipse(15% 13% at 60% 72%)','ellipse(39% 18% at 51% 17%)'][i];
});
group('#momentos',i=>$('blockquote').textContent=['«Pasa, hay sitio en la mesa.»','«El primer sorbo es para ti.»','«¿A quién invitarías hoy a un café?»'][i]);
let firma=0,tinta=0;
function version(){
  const color=['azul','negro','blanco'][tinta];
  const file=(firma?'nombre':'rostro')+'-'+color+'.svg';
  $('#marca').src=file;
  $('#marca').alt=(firma?'Logotipo ':'Isotipo ')+color;
  $('#muestra').style.background=['var(--ci)','#f4f4f4','var(--az)'][tinta];
  $('#descarga').href=file;
  $('#descarga').download='coffe-christ-'+file;
  $('#uso').textContent=(firma?'El nombre completo presenta la marca en el empaque o la fachada.':'El rostro funciona como avatar, sello o distintivo en el vaso.')+' '+['Usa el azul sobre fondos claros.','Usa el negro para impresión a una tinta.','Reserva el blanco para fondos oscuros.'][tinta];
}
group('#firmas',i=>{firma=i;version()});
group('#tintas',i=>{tinta=i;version()});
$('#trazo').oninput=e=>$('.plano').style.setProperty('--oculto',100-e.target.value+'%');
group('#margen',i=>$('.reserva').classList.toggle('sin',i===1));
function size(){
  const v=$('#escala').value+'px';
  $('.reserva').style.setProperty('--alto',v);
  $('#valor').value=v;
}
$('#escala').oninput=size;
size();
let error=0;
function compare(ok){
  $('#prueba').dataset.mal=ok?'':error;
  $('#corregir').textContent=ok?'Ver alteración':'Ver corrección';
  $('#regla').textContent=ok?'Versión original en azul sobre blanco.':['Conserva la proporción entre el ancho y el alto.','Mantén el azul al 100 % en fondos claros.','Deja los bordes limpios, sin sombras ni efectos.','Mantén la orientación original de las dos líneas.'][error];
}
group('#errores',i=>{error=i;compare(false)});
$('#corregir').onclick=()=>compare($('#prueba').dataset.mal!=='');
const palette=[
  ['Azul','#02329B','99 / 68 / 0 / 39',40],
  ['Blanco','#FFFFFF','0 / 0 / 0 / 0',40],
  ['Celeste','#B4D6FF','29 / 16 / 0 / 0',10],
  ['Dorado','#F9C76B','0 / 20 / 57 / 2',5],
  ['Café','#2E201B','0 / 30 / 41 / 82',5]
];
let timer;
palette.forEach(([name,hex,cmyk,part],i)=>{
  const btn=document.createElement('button'),bar=document.createElement('div');
  const rgb=hex.slice(1).match(/../g).map(x=>parseInt(x,16)).join(' / ');
  for(const item of [btn,bar]){
    item.style.color=i===0||i===4?'white':'var(--az)';
    item.style.background=hex;
  }
  bar.style.width=part+'%';
  bar.textContent=part+'%';
  bar.setAttribute('aria-label',name+' '+part+'%');
  $('#mezcla').append(bar);
  btn.innerHTML='<b>'+name+' ⧉</b><strong>'+hex+'</strong><span>RGB '+rgb+'</span><span>CMYK '+cmyk+'</span>';
  btn.onclick=async()=>{
    try{await navigator.clipboard.writeText(hex);$('#aviso').textContent=hex+' copiado'}
    catch{window.prompt('Copia este código HEX',hex)}
    clearTimeout(timer);
    timer=setTimeout(()=>$('#aviso').textContent='',2200);
  };
  $('#paleta').append(btn);
});
$('#tam').oninput=e=>$('textarea').style.fontSize=e.target.value+'px';
let piece=0,reverse=false;
function show(){
  $('.escena').dataset.pieza=piece;
  $('.escena').classList.toggle('inversa',reverse);
  $('.objeto img').src=(piece===1?'nombre':'rostro')+(reverse?'-blanco.svg':'-azul.svg');
  $('.objeto img').alt=['Vaso con el rostro','Bolsa con el logotipo','Letrero circular con el rostro'][piece];
  $('#pie').textContent=['Vaso · El rostro queda centrado bajo la tapa.','Bolsa · El nombre ocupa el frente, debajo del cierre.','Letrero · La silueta del cabello sigue el borde circular.'][piece];
}
group('#objetos',i=>{piece=i;show()});
$('#invertir').onclick=()=>{reverse=!reverse;show()};
