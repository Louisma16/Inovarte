const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg',S={};
let ms=2100,busy=false,datos,actual='',reducir=matchMedia('(prefers-reduced-motion: reduce)').matches;
const nuevo=(tag,clase,texto)=>{const e=document.createElement(tag);if(clase)e.className=clase;if(texto)e.textContent=texto;return e};
const wa=t=>'https://wa.me/'+datos.whatsapp+'?text='+encodeURIComponent(t);
function imagen(src,alt){const i=nuevo('img','foto');i.src=src;i.alt=alt;i.loading='lazy';return i}
function go(k){history.pushState(null,'','#'+k)}
async function show(k){
  const s=datos.secciones.find(x=>x.id===k);
  actual=k;$('visor').close();
  $('home').hidden=!!s;$('view').hidden=!s;
  if(!s)return;
  $('title').textContent=s.nombre;$('desc').textContent=s.descripcion;
  $('banner').style.background=s.color;$('banner').classList.toggle('light',s.textoBlanco);
  $('chips').replaceChildren(...s.etiquetas.map(t=>nuevo('span','',t)));
  $('wa').href=wa('Hola, quiero información sobre '+s.nombre);
  $('photos').replaceChildren();
  let lista=[];
  try{lista=await (await fetch('data/proyectos/'+k+'.json',{cache:'no-cache'})).json()}catch(e){console.error('Revisa el JSON de '+k,e)}
  if(actual!==k)return;
  const carpeta='img/proyectos/'+k+'/';
  if(!lista.length){$('photos').replaceChildren(...[1,2,3,4].map(()=>nuevo('div','foto','Próximamente')));return}
  $('photos').replaceChildren(...lista.map(p=>{
    const b=nuevo('button');
    b.append(imagen(carpeta+p.fotos[0],p.nombre),nuevo('div','',p.nombre));
    b.onclick=()=>{
      $('carrusel').replaceChildren(...p.fotos.map(f=>imagen(carpeta+f,p.nombre)));
      $('pnombre').textContent=p.nombre;$('pdesc').textContent=p.descripcion||'';
      $('similar').href=wa('Hola, quiero un trabajo similar a: '+p.nombre+' ('+s.nombre+')');
      $('visor').showModal();
    };
    return b;
  }));
}
function circle(){}
let forma='chorros',dedos=[];
function splatPath(){
  const F={salpicon:[13,.5,.45,.75,.11],chorros:[16,.65,.65,1.05,.07],gordita:[9,.55,.25,.45,.18]};
  const [n,prob,min,extra,punta]=F[forma],pt=(a,r)=>(Math.cos(a)*r).toFixed(3)+' '+(Math.sin(a)*r).toFixed(3);
  const anchos=[...Array(n)].map(()=>.55+Math.random()),total=anchos.reduce((x,y)=>x+y);
  let a=0,v=1,d='M'+pt(0,1);
  dedos=[];
  anchos.forEach((w,i)=>{
    const paso=w/total*Math.PI*2,m=a+paso/2,fin=a+paso,v2=i==n-1?1:.93+Math.random()*.2;
    if(Math.random()<prob){
      const L=1+min+Math.random()*(extra-min),bola=punta*(.7+Math.random()*.7)/L,cuello=bola*.45;
      d+=`C${pt(a+paso*.35,v)} ${pt(m-cuello*.6,1.08)} ${pt(m-cuello,L-.08)}`
        +`C${pt(m-bola*2,L+bola*L*1.7)} ${pt(m+bola*2,L+bola*L*1.7)} ${pt(m+cuello,L-.08)}`
        +`C${pt(m+cuello*.6,1.08)} ${pt(fin-paso*.35,v2)} ${pt(fin,v2)}`;
      dedos.push([m,L]);
    }else{
      const r=1.18+Math.random()*.3;
      d+=`C${pt(a+paso*.1,r)} ${pt(fin-paso*.1,r)} ${pt(fin,v2)}`;
    }
    a=fin;v=v2;
  });
  return d+'Z';
}
function curtainPath(W,H){
  const n=Math.max(5,Math.round(W/80)),w=W/n;
  let d=`M-10 ${H+20}V-30`;
  for(let i=0;i<n;i++){
    const x=i*w,top=-60-Math.random()*170,a=x+w*.25,b=x+w*.75;
    d+=`Q${a} -30 ${a} -55V${top}C${a} ${top-w*.4} ${b} ${top-w*.4} ${b} ${top}V-55Q${b} -30 ${x+w} -30`;
  }
  return d+`H${W+10}V${H+20}Z`;
}
function splash(k,card,x,y){
  if(busy)return;
  if(reducir){try{go(k)}catch(e){}show(k);scrollTo(0,0);return}
  busy=true;card.classList.add('hit');
  const fx=$('fx'),W=innerWidth,H=innerHeight,color=S[k][1];
  const far=Math.hypot(Math.max(x,W-x),Math.max(y,H-y)),size=Math.min(W,H,600)*.24;
  $('blob').setAttribute('d',splatPath());
  $('shine').setAttribute('d','M-.7 -.15Q-.62 -.6 -.2 -.72M-.72 .08L-.73 .1');
  $('curtain').setAttribute('d',curtainPath(W,H));
  fx.setAttribute('fill',color);
  $('drops').replaceChildren();
  const drops=[...Array(18)].map((_,i)=>{
    const f=dedos.length?dedos[i%dedos.length]:[i,1.5],lejos=i>=dedos.length;
    const ang=lejos?Math.random()*6.283:f[0],r=3+Math.random()*(lejos?7:11);
    const el=document.createElementNS(NS,'ellipse');el.setAttribute('rx',r*1.5);el.setAttribute('ry',r);$('drops').append(el);
    return{a:ang,d:size*(lejos?1.7+Math.random():f[1]+.45+Math.random()*.2),el};
  });
  $('splat').style.display='';$('curtain').style.display='none';
  fx.style.display='block';
  let t0,swapped=false;
  function frame(t){
    t0??=t;
    const p=Math.min((t-t0)/ms,1);
    const a=Math.min(p/.26,1),pop=1+2.7*Math.pow(a-1,3)+1.7*Math.pow(a-1,2);
    const b=Math.max(0,Math.min((p-.36)/.18,1)),grow=b*b*b;
    const sc=Math.max(.01,size*pop+(far*1.15-size)*grow);
    const tr=`translate(${x} ${y}) scale(${sc})`;
    $('blob').setAttribute('transform',tr);$('shine').setAttribute('transform',tr);
    for(const d of drops){const r=d.d*pop+far*grow,px=x+Math.cos(d.a)*r,py=y+Math.sin(d.a)*r;d.el.setAttribute('cx',px);d.el.setAttribute('cy',py);d.el.setAttribute('transform',`rotate(${d.a*180/Math.PI} ${px} ${py})`)}
    if(p>=.55&&!swapped){swapped=true;card.classList.remove('hit');try{go(k)}catch(e){}show(k);scrollTo(0,0);$('splat').style.display='none';$('curtain').style.display=''}
    if(swapped){const q=Math.max(0,(p-.6)/.4);$('curtain').setAttribute('transform',`translate(0 ${q*q*(H+270)})`)}
    if(p<1)requestAnimationFrame(frame);
    else{fx.style.display='none';busy=false;$('title').focus({preventScroll:true})}
  }
  requestAnimationFrame(frame);
}
$('back').onclick=()=>{history.pushState(null,'',location.pathname);show('');scrollTo(0,0)};
$('aviso').hidden=!reducir;
$('forzar').onclick=()=>{reducir=false;$('aviso').hidden=true};
addEventListener('popstate',()=>show(location.hash.slice(1)));
(async()=>{
  try{datos=await (await fetch('data/secciones.json',{cache:'no-cache'})).json()}
  catch(e){$('cards').textContent='No se pudo leer data/secciones.json. Abre el sitio con Live Server y revisa el archivo.';return}
  $('cotizar').href=wa('Hola, quiero una cotización');
  for(const s of datos.secciones){
    S[s.id]=[s.nombre,s.color];
    const b=nuevo('button','card'+(s.textoBlanco?' light':''));
    b.style.background=s.color;
    b.append(s.banner?imagen('img/banners/'+s.banner,''):nuevo('span','foto','Tu banner'),nuevo('span','',s.nombre));
    b.onclick=e=>{const r=b.getBoundingClientRect();splash(s.id,b,e.detail?e.clientX:r.x+r.width/2,e.detail?e.clientY:r.y+r.height/2)};
    $('cards').append(b);
  }
  show(location.hash.slice(1));
})();
