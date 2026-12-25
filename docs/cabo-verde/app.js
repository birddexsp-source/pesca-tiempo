'use strict';
/* fila de data.js: 0 id · 1 grupo · 2 sección · 3 nombre · 4 científico · 5 rasgos · 6 aviso · 7 tamaño
   8 dónde · 9 euskera · 10 texto · 11 fuente · 12 parecidas · 13 fotos [clave, autor] · 14 rareza */
const E=window.ESPECIES, $=i=>document.getElementById(i), BY=Object.fromEntries(E.map((e,i)=>{e.num=String(i+1).padStart(3,'0');return [e[0],e]}));
const G=[['peces','Peces'],['aves','Aves'],['grandes','Grandes'],['bichos','Bichos']];
const RZ=['Común','Poco común','Raro','Épico','Legendario','Místico'];
const ISLAS=['Sal','Boa Vista','Santiago','São Vicente','Santo Antão','Fogo','Maio','São Nicolau','Brava','En el mar'];
const PELIGRO=/no tocar|venen|urtic|peligros|aguij|quema|pincha|cuchilla|no meter|no pisar|tóxica|no coger/i;
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const img=(e,n=0)=>'img/'+e[13][n][0]+'.webp';

/* ---------- guardado ---------- */
const lee=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(_){return d}};
const pon=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
let V=lee('cabo-vistos',{});
/* la primera versión guardaba solo la fecha «d/m/aaaa»: se convierte, no se pierde */
for(const k in V){if(typeof V[k]==='string'){const [d,m,a]=V[k].split('/');V[k]={t:new Date(a,m-1,d).getTime()||Date.now()}}if(!BY[k])delete V[k]}
const AJ=Object.assign({vista:'lista',cols:3,sonido:true,isla:''},lee('cabo-ajustes',{}));
const guarda=()=>{pon('cabo-vistos',V);pon('cabo-ajustes',AJ)};
const bd=()=>new Promise((ok,ko)=>{const r=indexedDB.open('cabo',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)});
const foto=async(k,v)=>{const d=await bd();return new Promise((ok,ko)=>{const s=d.transaction('f',v===undefined?'readonly':'readwrite').objectStore('f');const r=v===undefined?s.get(k):v===null?s.delete(k):s.put(v,k);r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)})};

const vistas=()=>E.filter(e=>V[e[0]]);

/* ---------- cromo y fila ---------- */
const CHECK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l5 5L20 6"/></svg>';
const LOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
const mini=e=>'t/'+e[0]+'.webp';
const cromo=e=>`<button class="cromo r${e[14]} ${V[e[0]]?'si':'no'}" data-a="${e[0]}" aria-label="${esc(e[3])}${V[e[0]]?', visto':', sin ver'}"><img loading="lazy" src="${img(e)}" alt=""><span class="num">${e.num}</span>${PELIGRO.test(e[6])?'<span class="ojo">Ojo</span>':''}<span class="ico">${V[e[0]]?CHECK:LOCK}</span><b>${esc(e[3])}</b><span class="rz"></span></button>`;
const fila=e=>`<div class="row r${e[14]}${V[e[0]]?' si':''}"><button class="abre" data-a="${e[0]}"><img loading="lazy" src="${mini(e)}" alt=""><span><b>${esc(e[3])}</b><i>${e[4]}</i><small><u></u>${RZ[e[14]]}${PELIGRO.test(e[6])?' · <em>Ojo</em>':''}</small></span></button><button class="tic" data-t="${e[0]}" aria-pressed="${!!V[e[0]]}" aria-label="Marcar ${esc(e[3])} como visto">${CHECK}</button></div>`;

/* ---------- pantallas ---------- */
let pag='inicio', desc='', recien='';
const MUNDOS={aves:{t:'Aves',f:e=>e[1]==='aves',cara:'Halcyon_leucocephala'},mar:{t:'Mar',f:e=>e[1]!=='aves',cara:'Chelonia_mydas'}};
const SUB=[['todo','Todo'],['peces','Peces'],['grandes','Grandes'],['bichos','Pulpos y más']];
const de=w=>E.filter(MUNDOS[w].f), hechas=l=>l.filter(e=>V[e[0]]).length;
const F={q:'',ver:'t',sub:'todo',orden:'f'};
const barra=(n,t)=>`<div class="bar"><i style="width:${100*n/t}%"></i></div>`;
const ARO=(n,t,sil)=>`<span class="arito" style="--p:${100*n/t}">${sil}</span>`;
function inicio(){
 const v=vistas().sort((a,b)=>V[b[0]].t-V[a[0]].t);
 const fondo=['Caretta_caretta','Phaethon_aethereus','Thalassoma_pavo','Halcyon_leucocephala'].filter(i=>BY[i]);
 const mundo_=(w,sil)=>{const l=de(w),n=hechas(l);return `<button data-ir="${w}">${ARO(n,l.length,svgSil(sil))}<span><b>${MUNDOS[w].t}</b><small>${n} de ${l.length}</small></span></button>`};
 const boton=(k,t,s,id,sil)=>`<button class="que ${k}" data-id="${k}"><img src="${img(BY[id])}" alt="">${svgSil(sil,'class="marca"')}<span><b>${t}</b><small>${s}</small></span></button>`;
 const faciles=(w,t)=>{const l=de(w).filter(e=>e[14]===0&&!V[e[0]]);return l.length?`<h2>${t}<small>desliza ›</small></h2><div class="grandes">${l.slice(0,12).map(e=>{const g=(window.GUIA||{})[e[0]];return `<button data-a="${e[0]}"><img loading="lazy" src="${img(e)}" alt=""><span><b>${esc(e[3])}</b><small>${esc(g?g.k:e[5].split(';')[0])}</small></span></button>`}).join('')}</div>`:''};
 const grupos=w=>secciones(de(w)).map(([s,l])=>`<button data-grupo="${w}|${s}" class="${w}">${svgSil(silueta(l[0]))}<b>${s.replace(/ \(.*\)/,'')}</b><small>${hechas(l)}/${l.length}</small></button>`).join('');
 return `<header class="cine">${fondo.map((i,n)=>`<img src="${img(BY[i])}" alt="" style="animation-delay:${n*5}s">`).join('')}<div><h1>Cabo Verde</h1><p><strong>${v.length}</strong> animales vistos</p></div></header>
 <div class="mundos">${mundo_('aves',window.SIL.f.Larus_michahellis)}${mundo_('mar',mar('pez'))}</div>
 <div id="desc" aria-live="polite">${desc}</div>
 <h2>¿Qué has visto?</h2>
 <div class="ques">${boton('ave','Un ave','Color y tamaño','Halcyon_leucocephala',window.SIL.f.Turdus_merula)}${boton('pez','Un pez','Forma y dibujo','Thalassoma_pavo',mar('pez'))}${boton('otro','Otra cosa','Tortugas, delfines, pulpos…','Chelonia_mydas',mar('tortuga'))}</div>
 ${v.length?`<h2>Lo último que has visto</h2><div class="tira">${v.slice(0,10).map(cromo).join('')}</div>`:''}
 ${faciles('aves','Aves que vas a ver')}${faciles('mar','Bajo el agua')}
 <h2>Por grupos</h2><div class="grupos">${grupos('aves')}${grupos('mar')}</div>
 <p class="mono" style="margin:18px 0;text-align:center">Míralos sin tocarlos ni molestarlos.</p>`;
}

/* ---------- identificar rápido: unas preguntas y quedan las candidatas ---------- */
const COLORES=[['b','Blanco','#f4f4f0'],['n','Negro','#151515'],['g','Gris o plata','#9aa3ad'],['m','Marrón','#8a5a34'],['a','Amarillo','#f2c230'],['r','Rojo o naranja','#e0503a'],['z','Azul o violeta','#3b7fe0'],['v','Verde','#3f9e62']];
const color=e=>(window.RASGOS[e[0]]||[''])[0];
/* la talla viene escrita («17-19.5 cm», «hasta 1,5 m»): se usa el centro del primer intervalo, en cm */
const talla=e=>{const m=e[7].replace(/,/g,'.').match(/([\d.]+)(?:-([\d.]+))?\s*(cm|m)\b/);if(!m)return 0;return (+m[1]+ +(m[2]||m[1]))/2*(m[3]==='m'?100:1)};
const HABITAT={mar:['Aves marinas','Gaviotas y charranes'],orilla:['Gaviotas y charranes','Garzas y compañía','Limícolas (orillas y salinas)'],tierra:['Aves de tierra','Rapaces y córvidos']};
const PREG={
 ave:{t:'Un ave',base:e=>e[1]==='aves',q:[
  ['donde','¿Dónde estaba?',[['mar','En el mar'],['orilla','Orilla o salina'],['tierra','Campo o pueblo']],(e,v)=>HABITAT[v].includes(e[2])||(v==='orilla'&&e[0]==='Pandion_haliaetus')],
  ['tam','¿Cómo de grande?',[['1','Como un gorrión'],['2','Como una paloma'],['3','Más grande']],(e,v)=>{const c=talla(e);return v==='1'?c<21:v==='2'?c>=18&&c<=46:c>40}]]},
 pez:{t:'Un pez',base:e=>e[1]==='peces',q:[
  ['forma','¿Qué forma tenía?',[['n','De pez normal'],['l','Muy alargado'],['f','Posado en el fondo'],['r','Raro o redondo']],(e,v)=>window.RASGOS[e[0]][1]===v],
  ['dib','¿Qué dibujo?',[['v','Barras de arriba abajo'],['h','Rayas a lo largo'],['p','Manchas o puntos'],['s','Liso']],(e,v)=>window.RASGOS[e[0]][2]===v],
  ['tam','¿Cómo de grande?',[['1','Menos que la mano'],['2','Como el antebrazo'],['3','Más grande']],(e,v)=>{const c=talla(e);return v==='1'?c<=20:v==='2'?c>15&&c<=60:c>50}]]},
 otro:{t:'Otra cosa',base:e=>e[1]==='grandes'||e[1]==='bichos',q:[
  ['tipo','¿Qué era?',[['Tortugas','Tortuga'],['Delfines y ballenas','Delfín o ballena'],['Tiburones y rayas','Tiburón o raya'],['Pulpos y jibias','Pulpo o jibia'],['Cangrejos, langostas y gambas','Cangrejo o gamba'],['Estrellas y erizos','Estrella o erizo'],['Babosas de mar','Babosa'],['Medusas y anémonas','Medusa']],(e,v)=>e[2]===v]]}
};
let ID={k:'ave',r:{},c:[]};
function candidatas(){const P=PREG[ID.k];return E.filter(e=>P.base(e)&&P.q.every(q=>!ID.r[q[0]]||q[3](e,ID.r[q[0]]))&&ID.c.every(c=>color(e).includes(c))).sort((a,b)=>a[14]-b[14])}
function resultados(){
 const l=candidatas();
 return `<h2>${l.length===1?'Solo puede ser esta':l.length?l.length+' posibles':'Ninguna encaja'}<small>${l.length>1?'las más comunes primero':''}</small></h2>
 ${l.length?`<div class="posibles">${l.map(e=>`<button class="posible" data-a="${e[0]}"><img loading="lazy" src="${img(e)}" alt=""><b>${esc(e[3])}</b><small>${esc(e[5].split(';')[0])}</small>${V[e[0]]?'<i>✓ visto</i>':''}</button>`).join('')}</div>`:'<p class="vacio">Quita algún color o alguna respuesta.</p>'}`;
}
function identifica(){
 const P=PREG[ID.k];
 return `<div class="cab"><button id="volver" aria-label="Volver">‹</button><h1>${P.t}</h1>${Object.keys(ID.r).length||ID.c.length?'<button id="limpia">Borrar</button>':''}</div>
 ${P.q.map(q=>`<h3>${q[1]}</h3><div class="islas">${q[2].map(o=>`<button data-q="${q[0]}" data-o="${o[0]}" aria-pressed="${ID.r[q[0]]===o[0]}">${o[1]}</button>`).join('')}</div>`).join('')}
 <h3>¿Qué colores viste?</h3><div class="paleta">${COLORES.map(c=>`<button data-color="${c[0]}" aria-pressed="${ID.c.includes(c[0])}"><i style="background:${c[2]}"></i>${c[1]}</button>`).join('')}</div>
 ${resultados()}<p class="mono" style="margin:14px 0">Orientativo: comprueba los rasgos en la ficha.</p>`;
}

function filtrados(w){
 const q=norm(F.q.trim());
 let a=de(w);
 if(w==='mar'&&F.sub!=='todo')a=a.filter(e=>e[1]===F.sub);
 if(q)a=a.filter(e=>norm(e[3]+' '+e[4]+' '+e[5]+' '+e[2]+' '+(e[9]||'')).includes(q));
 if(F.ver==='si')a=a.filter(e=>V[e[0]]);else if(F.ver==='no')a=a.filter(e=>!V[e[0]]);
 return a;
}
const secciones=a=>{const S=new Map();for(const e of a){if(!S.has(e[2]))S.set(e[2],[]);S.get(e[2]).push(e)}return [...S]};
const cuentaSec=s=>{const t=E.filter(e=>e[2]===s),n=hechas(t);return n===t.length?'COMPLETA':n+' / '+t.length};
function cuerpo(w){
 const a=filtrados(w);
 if(!a.length)return `<p class="vacio">${F.q?'Nada con eso. Prueba con otra palabra.':F.ver==='si'?'Todavía no has visto ninguno de aquí.':'Aquí no queda nada por ver.'}</p>`;
 const S=secciones(a);
 return `<div class="familias">${S.map(([s,l],i)=>`<button data-sec="${i}"><img loading="lazy" src="${mini(l[0])}" alt=""><span>${s.replace(/ \(.*\)/,'')}</span></button>`).join('')}</div>
 ${S.map(([s,l],i)=>`<section id="s${i}"><h2>${s}<small data-cuenta="${s}">${cuentaSec(s)}</small></h2>${AJ.vista==='cromos'?`<div class="rej" style="--cols:${AJ.cols}">${l.map(cromo).join('')}</div>`:l.map(fila).join('')}</section>`).join('')}`;
}
function mundo(w){
 const l=de(w),n=hechas(l);
 return `<header class="portada baja"><img src="${img(BY[MUNDOS[w].cara]||l[0])}" alt=""><div><h1>${MUNDOS[w].t}</h1><p><strong id="nmundo">${n}</strong> de ${l.length} vistos</p>${barra(n,l.length)}</div></header>
 <div class="tools">${w==='mar'?`<div class="seg">${SUB.map(([k,t])=>`<button data-sub="${k}" aria-pressed="${k===F.sub}">${t}</button>`).join('')}</div>`:''}
 <div class="linea"><input id="q" type="search" placeholder="Buscar: nombre, color, rayas…" aria-label="Buscar" value="${esc(F.q)}"><button id="vista" aria-label="Cambiar entre lista y cromos">${AJ.vista==='cromos'?'☰':'▦'}</button></div>
 <div class="seg fino">${[['t','Todos'],['si','Vistos'],['no','Faltan']].map(([k,t])=>`<button data-ver="${k}" aria-pressed="${k===F.ver}">${t}</button>`).join('')}</div></div>
 <div id="cuerpo">${cuerpo(w)}</div>`;
}
const fecha=t=>new Date(t).toLocaleDateString('es',{day:'numeric',month:'short'});
function lista(){
 const v=vistas().sort((a,b)=>V[a[0]].t-V[b[0]].t);v.forEach((e,i)=>e.orden=i+1);
 const o=F.orden==='n'?[...v].sort((a,b)=>a[3].localeCompare(b[3],'es')):[...v].reverse();
 const na=v.filter(e=>e[1]==='aves').length,islas=new Set(v.map(e=>V[e[0]].i).filter(Boolean)),dias=new Set(v.map(e=>new Date(V[e[0]].t).toDateString()));
 return `<h1 class="tit1">Mi lista</h1>
 <div class="cifras"><div class="tile"><b>${na}</b><span>aves</span></div><div class="tile"><b>${v.length-na}</b><span>del mar</span></div><div class="tile"><b>${dias.size}</b><span>días</span></div><div class="tile"><b>${islas.size}</b><span>sitios</span></div></div>
 ${v.length?`<div class="seg fino" style="margin:12px 0"><button data-orden="f" aria-pressed="${F.orden!=='n'}">Por fecha</button><button data-orden="n" aria-pressed="${F.orden==='n'}">Por nombre</button></div>
 ${o.map(e=>{const s=V[e[0]];return `<button class="reg r${e[14]}" data-a="${e[0]}"><span class="ord">${e.orden}</span><img loading="lazy" src="${mini(e)}" data-mia="${e[0]}" alt=""><span><b>${esc(e[3])}</b><span class="mono">${fecha(s.t)}${s.i?' · '+s.i:''}</span>${s.n?`<span class="apunte">${esc(s.n)}</span>`:''}</span></button>`}).join('')}
 <button class="btn pri" id="comparte" style="width:100%;margin-top:6px">Compartir mi lista</button>`:'<p class="vacio">Tu lista está vacía.<br>En Aves o en Mar, toca el círculo de lo que veas.</p>'}
 <h2>Ajustes</h2><div class="sec"><button class="btn" id="son">Sonido: ${AJ.sonido?'sí':'no'}</button><button class="btn" id="copia">Copiar mi copia</button><button class="btn" id="resta">Recuperar copia</button></div>
 <textarea id="txt" rows="4" hidden aria-label="Copia de seguridad"></textarea><button class="btn pri" id="aplica" hidden style="width:100%;margin-top:8px">Recuperar lo pegado</button>
 <p class="mono" id="msg" style="margin:8px 0 20px">La copia guarda lo visto, fechas, sitios y notas. Tus fotos no van dentro.</p>`;
}
const PAGS={inicio,id:identifica,aves:()=>mundo('aves'),mar:()=>mundo('mar'),lista};
function pinta(arriba){
 const y=scrollY;
 $('main').innerHTML=PAGS[pag]();
 document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.p===pag?'page':'false'));
 /* en la lista manda tu foto, si la hay */
 if(pag==='lista')document.querySelectorAll('[data-mia]').forEach(i=>foto(i.dataset.mia).then(u=>{if(u)i.src=u}).catch(()=>{}));
 scrollTo(0,arriba?0:y);
 /* el que acabas de ver enciende su color */
 if(recien){document.querySelectorAll(`[data-a="${recien}"],[data-t="${recien}"]`).forEach(b=>(b.closest('.row')||b).classList.add('enciende'));recien=''}
}

/* ---------- ficha y visor de fotos ---------- */
function abreHoja(html){const h=$('hoja');h.innerHTML='<button class="x" data-x aria-label="Cerrar">×</button><div>'+html+'</div>';if(h.hidden){h.hidden=false;document.body.style.overflow='hidden';history.pushState({h:1},'')}h.scrollTop=0}
function cierraHoja(){$('hoja').hidden=true;document.body.style.overflow='';pinta()}
addEventListener('popstate',()=>{if($('lupa')){$('lupa').remove();return}if($('visor')){$('visor').remove();return}if($('cel'))$('cel').remove();if(!$('hoja').hidden)cierraHoja();else if(pag==='id')ir('inicio')});
function visor(e,n){
 const d=document.createElement('div');d.id='visor';
 d.innerHTML=`<button class="x" data-x aria-label="Cerrar">×</button><span class="cuantas"></span><div class="pista">${e[13].map(([k,a])=>`<figure><div><img loading="lazy" src="img/${k}.webp" alt="${esc(e[3])}"></div><figcaption>${esc(a)}</figcaption></figure>`).join('')}</div>`;
 document.body.appendChild(d);history.pushState({v:1},'');
 const p=d.querySelector('.pista'),c=d.querySelector('.cuantas'),pon=()=>c.textContent=(Math.round(p.scrollLeft/p.clientWidth)+1)+' / '+e[13].length;
 p.scrollLeft=n*p.clientWidth;pon();p.onscroll=pon;
 /* tocar la foto acerca y aleja */
 d.onclick=ev=>{if(ev.target.closest('[data-x]'))history.back();else if(ev.target.tagName==='IMG'){const f=ev.target.closest('figure');f.classList.toggle('zoom');const s=ev.target.parentNode;s.scrollLeft=(s.scrollWidth-s.clientWidth)/2;s.scrollTop=(s.scrollHeight-s.clientHeight)/2}};
}
const dia=t=>{const d=new Date(t);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
/* ---------- cómo distinguirlo: fotos con marcas (datos en guia.js) ----------
   Las marcas van en % sobre la foto y las pinta la app, no están grabadas en
   la imagen: se corrigen cambiando dos números en guia.js. */
const COL=['#FFD23F','#3FD8C4','#FF7A59','#B98CFF','#8EE04A'];
/* ---------- lupa: cada número acerca la foto a esa característica ----------
   Recorre todas las marcas de todas las fotos de la especie. La foto grande
   (z/) se usa si está; si no, la normal. */
const ZOOM=2.6;
function lupa(e,clave,num){
 const g=window.GUIA[e[0]],pasos=g.f.flatMap(([k,m])=>m.map((q,i)=>({k,i,x:q[0],y:q[1],t:q[2]})));
 let k=clave,n=num<0?-1:pasos.findIndex(p=>p.k===clave&&p.i===num);
 const d=document.createElement('div');d.id='lupa';
 d.innerHTML=`<header><b>${esc(e[3])}</b><button data-x aria-label="Cerrar">×</button></header><div class="escenario"><div class="lienzo"></div></div>
 <div class="panel"><p class="mono cuenta"></p><p class="rasgo" aria-live="polite"></p><div class="numeros"></div><div class="paso"><button class="btn" data-d="-1">‹ Anterior</button><button class="btn" data-todo>Foto entera</button><button class="btn pri" data-d="1">Siguiente ›</button></div></div>`;
 document.body.appendChild(d);history.pushState({l:1},'');
 const esc_=d.querySelector('.escenario'),l=d.querySelector('.lienzo');let puesta='',im;
 function coloca(entera){
  const W=esc_.clientWidth,H=esc_.clientHeight;if(!im.naturalWidth)return;
  const f=Math.min(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*f,h=im.naturalHeight*f,p=entera?null:pasos[n],z=p?ZOOM:1;
  const eje=(T,t,c)=>t*z<=T?(T-t*z)/2:Math.min(0,Math.max(T-t*z,T/2-c/100*t*z));
  l.style.width=w+'px';l.style.height=h+'px';
  l.style.transform=`translate(${eje(W,w,p?p.x:50)}px,${eje(H,h,p?p.y:50)}px) scale(${z})`;
  l.style.setProperty('--inv',1/z);
 }
 function pinta_(){
  const p=pasos[n];if(p)k=p.k;
  const mias=pasos.filter(q=>q.k===k);
  if(puesta!==k){puesta=k;l.classList.add('seco');
   l.innerHTML=`<img alt="${esc(e[3])}">`+mias.map(q=>`<button data-n="${q.i}" style="left:${q.x}%;top:${q.y}%;--c:${COL[q.i%5]}" aria-label="${esc(q.t)}"><b>${q.i+1}</b></button>`).join('');
   im=l.querySelector('img');const pequena=`img/${k}.webp`;
   /* primero entera y luego se acerca: así se ve de dónde sale el detalle */
   im.onload=()=>{coloca(true);l.offsetWidth;setTimeout(()=>{l.classList.remove('seco');coloca()},250)};
   im.onerror=()=>{im.onerror=null;im.src=pequena};im.src=`z/${k}.webp`;l.style.transform=''}
  else coloca();
  l.querySelectorAll('button').forEach(b=>b.classList.toggle('on',!!p&&+b.dataset.n===p.i));
  d.classList.toggle('cerca',!!p);
  d.querySelector('.cuenta').textContent=p?`Detalle ${n+1} de ${pasos.length}`:'Toca un número';
  const q=d.querySelector('.rasgo');q.textContent=p?p.t:g.k;q.style.setProperty('--c',p?COL[p.i%5]:'var(--line)');
  d.querySelector('.numeros').innerHTML=mias.map(m=>`<button data-n="${m.i}" style="--c:${COL[m.i%5]}" aria-pressed="${!!p&&p.i===m.i}">${m.i+1}</button>`).join('')+(g.f.length>1?g.f.map(([x],i)=>`<button class="mini_" data-foto_="${x}" aria-label="Foto ${i+1}" aria-pressed="${x===k}"><img src="img/${x}.webp" alt=""></button>`).join(''):'');
 }
 const anda=s=>{if(n<0){n=pasos.findIndex(p=>p.k===k);if(s<0)n=(n-1+pasos.length)%pasos.length}else n=(n+s+pasos.length)%pasos.length;pinta_()};
 let x0=null,movido=false;
 esc_.onpointerdown=ev=>{x0=ev.clientX;movido=false};
 esc_.onpointerup=ev=>{if(x0!==null&&Math.abs(ev.clientX-x0)>50){movido=true;anda(ev.clientX<x0?1:-1)}x0=null};
 d.onclick=ev=>{const t=ev.target.closest('button');
  if(!t){if(!movido&&n>=0&&ev.target.closest('.escenario')){n=-1;pinta_()}return}
  if('x' in t.dataset)history.back();
  else if(t.dataset.n){n=pasos.findIndex(p=>p.k===k&&p.i===+t.dataset.n);pinta_()}
  else if(t.dataset.foto_){k=t.dataset.foto_;n=-1;pinta_()}
  else if('todo' in t.dataset){n=-1;pinta_()}
  else if(t.dataset.d)anda(+t.dataset.d)};
 pinta_();
}
function fuentes(e){const w=((window.GUIA||{})[e[0]]||{}).w||[];
 return (window.GUIA||{})[e[0]]?`<h4>Fuentes</h4><p class="mono">${w.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`).concat(`<a href="https://www.inaturalist.org/search?q=${encodeURIComponent(e[4])}" target="_blank" rel="noopener">iNaturalist</a>`).join(' · ')}<br>Las marcas y los textos cortos están hechos a partir de las fotos; no los ha revisado ningún experto.</p>`:''}
function ficha(id){
 const e=BY[id],mio=V[id],n=e[13].length;
 abreHoja(`<button class="grande" data-foto="0"><img src="${img(e)}" alt="${esc(e[3])}"><span>${n} foto${n>1?'s':''}</span><div class="nombre"><em>Nº ${e.num} · ${e[2]}</em><h3>${esc(e[3])}</h3><i>${e[4]}</i></div></button>
 <div class="f r${e[14]}"><p class="chips"><span class="chipr">${RZ[e[14]]}</span>${e[9]?`<span class="eus">EUS · ${e[9]}</span>`:''}${mio?'<span class="visto">✓ Visto</span>':''}</p>
 ${e[6]?`<p class="nota">${e[6]}</p>`:''}
 ${pistas(e)}${tamano(e)}${conducta(e)}${versus(e)}
 <details class="bloque"><summary>Más sobre la especie</summary><ul>${e[5].split(';').map(t=>{t=t.trim();return '<li>'+t[0].toUpperCase()+t.slice(1)+'</li>'}).join('')}</ul>${e[10]?`<p>${esc(e[10])}</p><p class="mono">${e[11]}</p>`:''}
 ${n>1?`<div class="galeria">${e[13].slice(1).map(([k],i)=>`<button data-foto="${i+1}" aria-label="Foto ${i+2}"><img loading="lazy" src="img/${k}.webp" alt=""></button>`).join('')}</div>`:''}${fuentes(e)}</details>
 ${mio?`<h4>Mi avistamiento</h4><label class="campo"><span>Día</span><input type="date" id="cuando" value="${dia(mio.t)}"></label><div class="islas">${ISLAS.map(i=>`<button data-isla="${i}" aria-pressed="${mio.i===i}">${i}</button>`).join('')}</div><textarea id="apunte" rows="2" maxlength="300" placeholder="Nota: dónde estaba, qué hacía…" aria-label="Nota">${esc(mio.n||'')}</textarea><div class="mia" id="mia" style="margin-top:10px"></div>`:''}</div>
 <div class="cta">${mio?`<button class="btn oro" data-env>Enviar cromo</button><label class="btn" for="fi">Mi foto</label><button class="btn" data-quita>Quitar</button>`:`<button class="btn pri" data-ver1>¡Visto!</button><label class="btn" for="fi">Con mi foto</label>`}<input id="fi" type="file" accept="image/*" hidden></div>`);
 if(mio){foto(id).then(u=>{if(u&&$('mia'))$('mia').innerHTML=`<img src="${u}" alt="Mi foto">`}).catch(()=>{});
  $('cuando').onchange=ev=>{if(ev.target.value){V[id].t=new Date(ev.target.value+'T12:00').getTime();guarda()}};
  $('apunte').oninput=ev=>{V[id].n=ev.target.value;guarda()}}
 $('fi').onchange=ev=>{const f=ev.target.files[0];if(!f)return;const im=new Image();im.onload=async()=>{const k=Math.min(1,1200/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(im.src);try{await foto(id,c.toDataURL('image/jpeg',.82))}catch(_){alert('No se ha podido guardar la foto en este móvil.')}if(V[id])ficha(id);else desbloquea(id)};im.src=URL.createObjectURL(f)};
 const h=$('hoja');
 h.onclick=ev=>{const t=ev.target.closest('button');if(!t)return;
  if('x' in t.dataset)history.back();
  else if(t.dataset.rasgo)lupa(e,t.dataset.k,+t.dataset.rasgo);
  else if(t.dataset.lupa){const n=ev.target.closest('i'),k=t.closest('.lam').dataset.k;lupa(e,k,n?[...t.querySelectorAll('i')].indexOf(n):+t.dataset.lupa)}
  else if(t.dataset.foto)visor(e,+t.dataset.foto);
  else if(t.dataset.a)ficha(t.dataset.a);
  else if('ver1' in t.dataset)desbloquea(id);
  else if(t.dataset.isla){V[id].i=AJ.isla=V[id].i===t.dataset.isla?'':t.dataset.isla;guarda();h.querySelectorAll('[data-isla]').forEach(b=>b.setAttribute('aria-pressed',V[id].i===b.dataset.isla))}
  else if('env' in t.dataset)envia(id);
  else if('quita' in t.dataset){if(t.dataset.seguro){delete V[id];guarda();foto(id,null).catch(()=>{});ficha(id)}else{t.dataset.seguro=1;t.textContent='¿Seguro? Toca otra vez'}}};
}

/* ---------- desbloqueo: el cromo llega en blanco y negro y se enciende ---------- */
let audio;
function suena(r){if(!AJ.sonido)return;try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();audio.resume();
 const notas=[523,659,784,1047,1319,1568,2093].slice(0,3+Math.min(r,4));
 notas.forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+.65+i*.09;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.7);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.75)})}catch(_){}}
function chispas(cv,color,n){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=cv.getContext('2d'),W=cv.width=cv.clientWidth,H=cv.height=cv.clientHeight,col=[color,'#D6A95A','#2EB6A4','#fff'];
 const p=Array.from({length:n},(_,i)=>{const a=Math.random()*6.283,v=3+Math.random()*9;return {x:W/2,y:H*.36,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3,s:3+Math.random()*5,c:col[i%4],g:Math.random()*6}});
 let t=0;(function paso(){c.clearRect(0,0,W,H);if(++t>130||!cv.isConnected)return;for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vx*=.96;q.vy=q.vy*.96+.25;c.globalAlpha=Math.max(0,1-t/130);c.fillStyle=q.c;c.fillRect(q.x,q.y,q.s,q.s*(.4+Math.abs(Math.sin(q.g+t/8))))}requestAnimationFrame(paso)})()}
function desbloquea(id){
 if(V[id])return;
 const e=BY[id],w=e[1]==='aves'?'aves':'mar',l=de(w),antes=hechas(l);
 V[id]={t:Date.now(),i:AJ.isla||''};guarda();recien=id;
 const r=e[14],d=document.createElement('div');d.id='cel';d.className='r'+r;d.setAttribute('role','dialog');d.setAttribute('aria-label','Cromo desbloqueado');
 d.innerHTML=`<div class="rayos"></div><canvas></canvas><div class="tit"><span class="chipr">${RZ[r]}</span><br>¡Desbloqueado!</div>
 <div class="escena"><div class="carta"><img class="gris" src="${img(e)}" alt=""><img class="tinta" src="${img(e)}" alt=""><span class="onda"></span><div class="pie"><span class="mono">Nº ${e.num}</span><br>${esc(e[3])}</div></div></div>
 <div class="info"><span class="mono">${MUNDOS[w].t}: ${antes+1} de ${l.length}</span><div class="bar"><i id="celbar" style="width:${100*antes/l.length}%"></i></div>
 <p class="mono" style="margin-top:8px">¿Dónde?</p><div class="islas">${ISLAS.map(i=>`<button data-isla="${i}" aria-pressed="${V[id].i===i}">${i}</button>`).join('')}</div></div>
 <div class="sec"><button class="btn" data-env>Enviar cromo</button><button class="btn oro" data-ok>Seguir</button></div>`;
 document.body.appendChild(d);
 suena(r);setTimeout(()=>{if(!d.isConnected)return;chispas(d.querySelector('canvas'),getComputedStyle(d).getPropertyValue('--rz'),50+r*35);if(navigator.vibrate)navigator.vibrate(r>2?[60,50,60,50,160]:[40,40,80]);$('celbar').style.width=100*(antes+1)/l.length+'%'},800);
 d.onclick=ev=>{const t=ev.target.closest('button');if(!t)return;
  if(t.dataset.isla){V[id].i=AJ.isla=V[id].i===t.dataset.isla?'':t.dataset.isla;guarda();d.querySelectorAll('[data-isla]').forEach(b=>b.setAttribute('aria-pressed',V[id].i===b.dataset.isla))}
  else if('env' in t.dataset)envia(id);
  else if('ok' in t.dataset){d.remove();if(!$('hoja').hidden)ficha(id);else pinta()}};
}
/* dibuja el cromo como imagen y lo comparte (o lo descarga si el móvil no sabe compartir) */
async function envia(id){
 const e=BY[id];let src=null;try{src=await foto(id)}catch(_){}
 const im=new Image();im.src=src||img(e);await im.decode();
 const c=document.createElement('canvas'),W=c.width=800,H=c.height=1000,g=c.getContext('2d');
 const col=['#9aa3ad','#4caf6f','#4d9bf0','#a06cf0','#e8b93d','#f0584d'][e[14]];
 const k=Math.max(W/im.width,H/im.height);g.drawImage(im,(W-im.width*k)/2,(H-im.height*k)/2,im.width*k,im.height*k);
 const gr=g.createLinearGradient(0,H*.55,0,H);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(4,10,8,.95)');g.fillStyle=gr;g.fillRect(0,H*.55,W,H*.45);
 g.strokeStyle=col;g.lineWidth=28;g.strokeRect(14,14,W-28,H-28);
 g.fillStyle='#D6A95A';g.fillRect(28,28,150,60);g.fillStyle='#2a1d05';g.font='600 34px monospace';g.fillText('Nº '+e.num,44,70);
 let t=62;g.fillStyle='#fff';do{g.font=`800 ${t}px Fraunces, serif`}while(g.measureText(e[3]).width>W-110&&(t-=2)>30);g.fillText(e[3],54,H-130);
 g.fillStyle=col;g.font='600 28px monospace';g.fillText(RZ[e[14]].toUpperCase()+(V[id]?.i?' · '+V[id].i:''),56,H-82);
 g.fillStyle='#ffffffaa';g.font='22px monospace';g.fillText(src?'Cromos de Cabo Verde · foto mía':('Cromos de Cabo Verde · foto: '+(e[13][0][1].split(',')[0])).slice(0,58),56,H-44);
 const blob=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.9)),f=new File([blob],'cromo-'+e.num+'.jpg',{type:'image/jpeg'});
 try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f],text:'¡He visto: '+e[3]+'!'});return}}catch(err){if(err.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}

/* ---------- eventos de las pantallas ---------- */
const ir=p=>{pag=p;F.q='';F.ver='t';pinta(true)};
$('nav').onclick=ev=>{const b=ev.target.closest('button');if(b)ir(b.dataset.p)};
$('main').onclick=ev=>{const t=ev.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.id){ID={k:d.id,r:{},c:[]};history.pushState({id:1},'');ir('id')}
 else if(d.q){ID.r[d.q]=ID.r[d.q]===d.o?'':d.o;if(!ID.r[d.q])delete ID.r[d.q];pinta()}
 else if(d.color){ID.c=ID.c.includes(d.color)?ID.c.filter(c=>c!==d.color):[...ID.c,d.color];pinta()}
 else if(t.id==='volver')history.back();
 else if(t.id==='limpia'){ID.r={};ID.c=[];pinta()}
 else if(d.t){if(V[d.t])ficha(d.t);else desbloquea(d.t)}
 else if(d.a)ficha(d.a);
 else if(d.ir)ir(d.ir);
 else if(d.grupo){const [w,g]=d.grupo.split('|');F.sub='todo';ir(w);const n=secciones(filtrados(w)).findIndex(x=>x[0]===g),el=$('s'+n);if(el)scrollTo(0,el.getBoundingClientRect().top+scrollY-document.querySelector('.tools').offsetHeight)}
 else if(d.sec){const s=$('s'+d.sec);scrollTo({top:s.getBoundingClientRect().top+scrollY-document.querySelector('.tools').offsetHeight,behavior:'smooth'})}
 else if(d.sub){F.sub=d.sub;pinta()}
 else if(d.ver){F.ver=d.ver;pinta()}
 else if(d.orden){F.orden=d.orden;pinta()}
 else if(t.id==='vista'){AJ.vista=AJ.vista==='cromos'?'lista':'cromos';guarda();pinta()}
 else if(t.id==='comparte'){const v=vistas().sort((a,b)=>V[a[0]].t-V[b[0]].t),s='Mi lista de Cabo Verde ('+v.length+')\n'+v.map((e,i)=>`${i+1}. ${e[3]} · ${fecha(V[e[0]].t)}${V[e[0]].i?' · '+V[e[0]].i:''}`).join('\n');
  if(navigator.share)navigator.share({text:s}).catch(()=>{});else navigator.clipboard?.writeText(s).then(()=>$('msg').textContent='Lista copiada.')}
 else if(t.id==='son'){AJ.sonido=!AJ.sonido;guarda();pinta()}
 else if(t.id==='copia'){const s=JSON.stringify({cabo:1,v:V});$('txt').hidden=false;$('txt').value=s;$('txt').select();navigator.clipboard?.writeText(s).then(()=>$('msg').textContent='Copiada. Pégala en un mensaje para guardarla.',()=>$('msg').textContent='Mantén pulsado el texto y cópialo.')}
 else if(t.id==='resta'){$('txt').hidden=$('aplica').hidden=false;$('txt').value='';$('txt').focus();$('msg').textContent='Pega aquí tu copia.'}
 else if(t.id==='aplica'){try{const o=JSON.parse($('txt').value);if(!o.cabo)throw 0;let n=0;for(const k in o.v)if(BY[k]&&!V[k]&&o.v[k].t>0){V[k]={t:+o.v[k].t,i:ISLAS.includes(o.v[k].i)?o.v[k].i:'',n:String(o.v[k].n||'').slice(0,300)};n++}guarda();pinta();$('msg').textContent='Recuperados '+n+'.'}catch(_){$('msg').textContent='Ese texto no es una copia de esta app. Cópiala entera y vuelve a pegarla.'}}
};
$('main').oninput=ev=>{if(ev.target.id==='q'){F.q=ev.target.value;$('cuerpo').innerHTML=cuerpo(pag)}};

/* ---------- descarga completa: cada foto se guarda en el móvil; si se corta, sigue al volver ---------- */
const estado=h=>{desc=h;if($('desc'))$('desc').innerHTML=h};
async function descarga(){
 if(!('serviceWorker' in navigator)||!window.caches){estado('Este navegador no permite usarla sin conexión.');return}
 if(navigator.serviceWorker.controller)navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});
 await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});navigator.storage?.persist?.();
 const c=await caches.open('cabo-fotos'),todas=[...E.map(mini),...E.flatMap(e=>e[13].map(f=>'img/'+f[0]+'.webp')),...Object.values(window.GUIA||{}).flatMap(g=>g.f.map(f=>'z/'+f[0]+'.webp'))];
 const ya=new Set((await c.keys()).map(r=>r.url)),faltan=todas.filter(u=>!ya.has(new URL(u,location.href).href));
 let listas=todas.length-faltan.length,fallos=0,i=0;
 const avance=()=>estado(`Descargando fotos para usarla sin conexión: ${listas} de ${todas.length}. No la cierres todavía.<progress max="${todas.length}" value="${listas}"></progress>`);
 const sirven=new Set(todas.map(u=>new URL(u,location.href).href));for(const u of ya)if(!sirven.has(u))c.delete(u);
 if(faltan.length){avance();await Promise.all([1,2,3,4,5,6].map(async()=>{while(i<faltan.length){const u=faltan[i++];try{await c.add(u);listas++}catch(_){fallos++}avance()}}))}
 await navigator.serviceWorker.ready;
 estado(fallos?`Faltan ${fallos} fotos. Vuelve a abrir la app con conexión para terminar.`:'✓ Todo descargado: ya funciona sin conexión.');
}
pinta();
descarga().catch(()=>estado('No se ha podido descargar todo. Abre la app otra vez con conexión.'));
