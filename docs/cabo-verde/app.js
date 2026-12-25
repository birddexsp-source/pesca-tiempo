'use strict';
/* fila de data.js: 0 id · 1 grupo · 2 sección · 3 nombre · 4 científico · 5 rasgos · 6 aviso · 7 tamaño
   8 dónde · 9 euskera · 10 texto · 11 fuente · 12 parecidas · 13 fotos [clave, autor] · 14 rareza */
const E=window.ESPECIES, $=i=>document.getElementById(i), BY=Object.fromEntries(E.map((e,i)=>{e.num=String(i+1).padStart(3,'0');return [e[0],e]}));
const G=[['peces','Peces'],['aves','Aves'],['grandes','Grandes'],['bichos','Bichos']];
const RZ=[['Común',10],['Poco común',20],['Raro',40],['Épico',80],['Legendario',160],['Místico',320]];
const ISLAS=['Sal','Boa Vista','Santiago','São Vicente','Santo Antão','Fogo','Maio','São Nicolau','Brava','En el mar'];
const RANGOS=[[0,'Grumete','Ocypode_cursor'],[150,'Marinera','Thalassoma_pavo'],[500,'Exploradora','Halcyon_leucocephala'],[1200,'Naturalista','Caretta_caretta'],[2500,'Capitana','Tursiops_truncatus'],[5000,'Leyenda del archipiélago','Megaptera_novaeangliae']];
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
const AJ=Object.assign({cols:3,sonido:true,isla:'',record:0},lee('cabo-ajustes',{}));
const guarda=()=>{pon('cabo-vistos',V);pon('cabo-ajustes',AJ)};
const bd=()=>new Promise((ok,ko)=>{const r=indexedDB.open('cabo',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)});
const foto=async(k,v)=>{const d=await bd();return new Promise((ok,ko)=>{const s=d.transaction('f',v===undefined?'readonly':'readwrite').objectStore('f');const r=v===undefined?s.get(k):v===null?s.delete(k):s.put(v,k);r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)})};

/* ---------- XP, rango y logros ---------- */
const vistas=()=>E.filter(e=>V[e[0]]);
const xp=()=>vistas().reduce((s,e)=>s+RZ[e[14]][1],0);
const rango=x=>{let i=0;while(i<RANGOS.length-1&&x>=RANGOS[i+1][0])i++;const a=RANGOS[i],b=RANGOS[i+1];return {i,nombre:a[1],cara:BY[a[2]],sig:b,pct:b?100*(x-a[0])/(b[0]-a[0]):100}};
const cuenta=f=>v=>v.filter(f).length;
const sec=s=>cuenta(e=>e[2]===s), grp=g=>cuenta(e=>e[1]===g), ids=(...l)=>cuenta(e=>l.includes(e[0]));
const LOGROS=[
 ['Primer cromo','Marca tu primera especie',1,v=>v.length,'Passer_iagoensis'],
 ['Buenas gafas','10 peces',10,grp('peces'),'Thalassoma_pavo'],
 ['Acuario andante','30 peces',30,grp('peces'),'Cephalopholis_taeniops'],
 ['Ojo al cielo','10 aves',10,grp('aves'),'Phaethon_aethereus'],
 ['Pajarera','30 aves',30,grp('aves'),'Halcyon_leucocephala'],
 ['Mil colores','5 loros, lábridos o damiselas',5,sec('Loros, lábridos y damiselas'),'Sparisoma_cretense'],
 ['Tortuga a la vista','Cualquier tortuga',1,sec('Tortugas'),'Caretta_caretta'],
 ['Salto de delfín','Un delfín o una ballena',1,sec('Delfines y ballenas'),'Stenella_frontalis'],
 ['Sin miedo','Un tiburón o una raya',1,sec('Tiburones y rayas'),'Negaprion_brevirostris'],
 ['Ocho brazos','Un pulpo y una jibia',2,ids('Octopus_vulgaris','Sepia_hierredda'),'Octopus_vulgaris'],
 ['De lado','3 cangrejos o langostas',3,sec('Cangrejos, langostas y gambas'),'Grapsus_adscensionis'],
 ['Cazadora de estrellas','4 estrellas o erizos',4,sec('Estrellas y erizos'),'Oreaster_clavatus'],
 ['Solo aquí','3 especies que solo viven en Cabo Verde',3,ids('Passer_iagoensis','Apus_alexandri','Acrocephalus_brevipennis','Alauda_razae','Hydrobates_jabejabe','Similiparma_hermani'),'Acrocephalus_brevipennis'],
 ['Mira, no toques','5 especies marcadas con «Ojo»',5,cuenta(e=>PELIGRO.test(e[6])),'Physalia_physalis'],
 ['Golpe de suerte','Un cromo legendario o místico',1,cuenta(e=>e[14]>=4),'Rhincodon_typus'],
 ['Cien cromos','100 especies',100,v=>v.length,'Chelonia_mydas'],
].map(([n,d,meta,f,c])=>({n,d,meta,f,c:BY[c]||E[0]}));
const logrados=()=>{const v=vistas();return LOGROS.filter(l=>l.f(v)>=l.meta)};

/* ---------- cromo ---------- */
const CHECK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l5 5L20 6"/></svg>';
const LOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
const cromo=e=>`<button class="cromo r${e[14]} ${V[e[0]]?'si':'no'}" data-a="${e[0]}" aria-label="${esc(e[3])}${V[e[0]]?', conseguido':', sin desbloquear'}"><img loading="lazy" src="${img(e)}" alt=""><span class="num">${e.num}</span>${PELIGRO.test(e[6])?'<span class="ojo">Ojo</span>':''}<span class="ico">${V[e[0]]?CHECK:LOCK}</span><b>${esc(e[3])}</b><span class="rz"></span></button>`;

/* ---------- pantallas ---------- */
let pag='inicio', grupo='peces', desc='';
function inicio(){
 const v=vistas(),x=xp(),r=rango(x);
 const faciles=E.filter(e=>!V[e[0]]&&e[14]===0);
 const dia=Math.floor(Date.now()/864e5);
 const sug=faciles.map((e,i)=>[((i*7919+dia*131)%997),e]).sort((a,b)=>a[0]-b[0]).slice(0,10).map(a=>a[1]);
 const ult=v.sort((a,b)=>V[b[0]].t-V[a[0]].t).slice(0,10);
 return `<h1 style="padding-top:18px">Cromos de Cabo Verde</h1><p class="mono">${v.length} de ${E.length} cromos · ${logrados().length} de ${LOGROS.length} logros</p><div id="desc" aria-live="polite">${desc}</div>
 <div class="hero"><div class="aro" style="--p:${r.pct}"><img src="${img(r.cara)}" alt=""></div><div class="d"><span class="mono">RANGO ${r.i+1} DE ${RANGOS.length}</span><b>${r.nombre}</b><div class="bar"><i style="width:${r.pct}%"></i></div><span class="mono">${x} XP${r.sig?` · faltan ${r.sig[0]-x} para ${r.sig[1]}`:''}</span></div></div>
 <div class="tiles">${G.map(([k,t])=>{const a=E.filter(e=>e[1]===k),n=a.filter(e=>V[e[0]]).length;return `<button class="tile" data-g="${k}"><b>${n}</b><span>${t} de ${a.length}</span><div class="bar"><i style="width:${100*n/a.length}%"></i></div></button>`}).join('')}</div>
 <button class="juego" id="jugar"><div><b>¿Qué es?</b><span>Entrena antes de meterte al agua · récord ${AJ.record}/10</span></div><i>?</i></button>
 ${ult.length?`<h2>Últimos cromos</h2><div class="tira">${ult.map(cromo).join('')}</div>`:''}
 ${sug.length?`<h2>Fáciles de ver <small>comunes que te faltan</small></h2><div class="tira">${sug.map(cromo).join('')}</div>`:''}
 <p class="mono" style="margin:18px 0">Mira, pero no toques ni recojas animales, conchas ni corales.</p>`;
}
const F={q:'',ver:'t',orden:'f'};
function rejilla(){
 const q=norm(F.q.trim());
 let a=E.filter(e=>(q?norm(e[3]+' '+e[4]+' '+e[5]+' '+e[2]+' '+(e[9]||'')).includes(q):e[1]===grupo));
 if(F.ver==='si')a=a.filter(e=>V[e[0]]);else if(F.ver==='no')a=a.filter(e=>!V[e[0]]);else if(F.ver!=='t')a=a.filter(e=>e[14]===+F.ver);
 if(!a.length)return `<p class="vacio">${q?'Nada con eso. Prueba con otra palabra.':F.ver==='si'?'Todavía no tienes ninguno aquí.':'No hay cromos con ese filtro.'}</p>`;
 const S=new Map();
 for(const e of F.orden==='r'?[...a].sort((x,y)=>x[14]-y[14]):a){const k=F.orden==='r'?RZ[e[14]][0]:e[2];if(!S.has(k))S.set(k,[]);S.get(k).push(e)}
 return [...S].map(([s,l])=>{const todos=F.orden==='r'?l:E.filter(e=>e[2]===s),n=todos.filter(e=>V[e[0]]).length;return `<section class="pagina"><h2>${s}<small class="${n===todos.length?'full':''}">${n===todos.length?'COMPLETA':n+' / '+todos.length}</small></h2><div class="rej">${l.map(cromo).join('')}</div></section>`}).join('');
}
function album(){
 return `<div class="tools"><div class="seg">${G.map(([k,t])=>`<button data-g="${k}" aria-pressed="${k===grupo}">${t}</button>`).join('')}</div>
 <div class="fila"><input id="q" type="search" placeholder="Nombre o rasgo: rayas, rojo…" aria-label="Buscar" value="${esc(F.q)}">
 <select id="ver" aria-label="Filtrar">${[['t','Todos'],['si','Los míos'],['no','Me faltan'],...RZ.map((r,i)=>[String(i),r[0]])].map(([k,t])=>`<option value="${k}" ${F.ver===k?'selected':''}>${t}</option>`).join('')}</select>
 <button id="orden" aria-label="Ordenar por ${F.orden==='f'?'rareza':'familia'}" title="Ordenar">${F.orden==='f'?'A↕':'★'}</button><button id="cols" aria-label="Tamaño de los cromos">${AJ.cols}×</button></div></div>
 <div id="rej" style="--cols:${AJ.cols}">${rejilla()}</div>`;
}
function logros(){
 const v=vistas();
 return `<h1 style="padding-top:18px">Logros</h1><p class="mono">${logrados().length} de ${LOGROS.length} conseguidos</p><div class="logros" style="margin-top:12px">${LOGROS.map(l=>{const n=Math.min(l.f(v),l.meta);return `<div class="logro${n>=l.meta?' ok':''}"><img loading="lazy" src="${img(l.c)}" alt=""><b>${l.n}</b><p>${l.d}</p><div class="bar"><i style="width:${100*n/l.meta}%"></i></div><span class="mono">${n}/${l.meta}</span></div>`}).join('')}</div>
 <h2>Rangos</h2>${RANGOS.map((r,i)=>`<div class="reg r${xp()>=r[0]?4:0}"><img src="${img(BY[r[2]])}" alt="" style="${xp()>=r[0]?'':'filter:grayscale(1) brightness(.6)'}"><div><b>${r[1]}</b><span class="mono">desde ${r[0]} XP</span></div></div>`).join('')}`;
}
function diario(){
 const v=vistas().sort((a,b)=>V[b[0]].t-V[a[0]].t);
 const dias=new Map();for(const e of v){const d=new Date(V[e[0]].t).toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'});if(!dias.has(d))dias.set(d,[]);dias.get(d).push(e)}
 const islas=new Set(v.map(e=>V[e[0]].i).filter(Boolean));
 return `<h1 style="padding-top:18px">Diario de viaje</h1>
 <div class="cifras"><div class="tile"><b>${v.length}</b><span>especies</span></div><div class="tile"><b>${dias.size}</b><span>días</span></div><div class="tile"><b>${islas.size}</b><span>sitios</span></div></div>
 ${v.length?[...dias].map(([d,l])=>`<h2>${d[0].toUpperCase()+d.slice(1)}<small>${l.length} cromos</small></h2>${l.map(e=>`<button class="reg r${e[14]}" data-a="${e[0]}"><img loading="lazy" src="${img(e)}" data-mia="${e[0]}" alt=""><div><b>${esc(e[3])}</b><span class="mono">${new Date(V[e[0]].t).toLocaleTimeString('es',{hour:'2-digit',minute:'2-digit'})}${V[e[0]].i?' · '+V[e[0]].i:''} · ${RZ[e[14]][0]}</span></div></button>`).join('')}`).join(''):'<p class="vacio">Tu diario empieza con el primer cromo.<br>Abre una especie y pulsa «¡La he visto!».</p>'}
 <h2>Ajustes</h2><div class="sec"><button class="btn" id="son">Sonido: ${AJ.sonido?'sí':'no'}</button><button class="btn" id="copia">Copiar mi copia</button><button class="btn" id="resta">Recuperar copia</button></div>
 <textarea id="txt" rows="4" hidden aria-label="Copia de seguridad"></textarea><button class="btn pri" id="aplica" hidden style="width:100%;margin-top:8px">Recuperar lo pegado</button>
 <p class="mono" id="msg" style="margin:8px 0 20px">La copia guarda tus cromos, fechas y sitios. Tus fotos no van dentro.</p>`;
}
const PAGS={inicio,album,logros,diario};
function pinta(arriba){
 $('main').innerHTML=PAGS[pag]();
 document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.p===pag?'page':'false'));
 /* en el diario manda tu foto, si la hay */
 if(pag==='diario')document.querySelectorAll('[data-mia]').forEach(i=>foto(i.dataset.mia).then(u=>{if(u)i.src=u}).catch(()=>{}));
 if(arriba)scrollTo(0,0);
}

/* ---------- ficha ---------- */
function abreHoja(html){const h=$('hoja');h.innerHTML='<button class="x" data-x aria-label="Cerrar">×</button><div>'+html+'</div>';if(h.hidden){h.hidden=false;document.body.style.overflow='hidden';history.pushState({h:1},'')}h.scrollTop=0}
function cierraHoja(){$('hoja').hidden=true;document.body.style.overflow='';pinta()}
addEventListener('popstate',()=>{if($('cel'))$('cel').remove();if(!$('hoja').hidden)cierraHoja()});
function ficha(id){
 const e=BY[id],n=e[13].length,mio=V[id];
 const par=e[12].map(([o,t])=>BY[o]?`<button class="par" data-a="${o}"><img src="${img(BY[o])}" alt=""><span><b>${esc(BY[o][3])}</b><small>${t}</small></span></button>`:'').join('');
 abreHoja(`<div class="car" id="car">${e[13].map(([k,a])=>`<figure><img src="img/${k}.webp" alt="${esc(e[3])}"><figcaption>${esc(a)}</figcaption></figure>`).join('')}</div>${n>1?`<div class="pts" id="pts">${e[13].map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`:''}
 <div class="f r${e[14]}"><span class="mono">Nº ${e.num}</span> <span class="chipr">${RZ[e[14]][0]} · ${RZ[e[14]][1]} XP</span><h3>${esc(e[3])}</h3><em>${e[4]}</em>
 <div class="datos"><div><span>Tamaño</span>${e[7]}</div><div><span>Euskera</span>${e[9]||'—'}</div><div class="g"><span>Dónde verla</span>${e[8]}</div></div>
 ${e[6]?`<p class="nota">${e[6]}</p>`:''}
 <h4>Se reconoce por</h4><ul>${e[5].split(';').map(t=>{t=t.trim();return '<li>'+t[0].toUpperCase()+t.slice(1)+'</li>'}).join('')}</ul>
 ${par?'<h4>No la confundas con</h4>'+par:''}${e[10]?`<h4>Sobre la especie</h4><p>${esc(e[10])}</p><p class="mono">${e[11]}</p>`:''}
 ${mio?`<h4>Tu avistamiento</h4><p class="mono" style="margin-bottom:8px">${new Date(mio.t).toLocaleString('es',{dateStyle:'long',timeStyle:'short'})}</p><div class="islas">${ISLAS.map(i=>`<button data-isla="${i}" aria-pressed="${mio.i===i}">${i}</button>`).join('')}</div><div class="mia" id="mia" style="margin-top:10px"></div>`:''}</div>
 <div class="cta">${mio?`<button class="btn oro" data-env>Enviar cromo</button><label class="btn" for="fi">Mi foto</label><button class="btn" data-quita>Quitar</button>`:`<button class="btn pri" data-ver>¡La he visto!</button><label class="btn" for="fi">Con foto</label>`}<input id="fi" type="file" accept="image/*" hidden></div>`);
 $('car').onscroll=ev=>{const i=Math.round(ev.target.scrollLeft/ev.target.clientWidth);document.querySelectorAll('#pts i').forEach((p,j)=>p.className=i===j?'on':'')};
 if(mio)foto(id).then(u=>{if(u&&$('mia'))$('mia').innerHTML=`<img src="${u}" alt="Mi foto">`}).catch(()=>{});
 $('fi').onchange=ev=>{const f=ev.target.files[0];if(!f)return;const im=new Image();im.onload=async()=>{const k=Math.min(1,1200/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(im.src);try{await foto(id,c.toDataURL('image/jpeg',.82))}catch(_){alert('No se ha podido guardar la foto en este móvil.')}if(V[id])ficha(id);else desbloquea(id)};im.src=URL.createObjectURL(f)};
 const h=$('hoja');
 h.onclick=ev=>{const t=ev.target.closest('button');if(!t)return;
  if('x' in t.dataset)history.back();
  else if(t.dataset.a)ficha(t.dataset.a);
  else if('ver' in t.dataset)desbloquea(id);
  else if(t.dataset.isla){V[id].i=AJ.isla=V[id].i===t.dataset.isla?'':t.dataset.isla;guarda();h.querySelectorAll('[data-isla]').forEach(b=>b.setAttribute('aria-pressed',V[id].i===b.dataset.isla))}
  else if('env' in t.dataset)envia(id);
  else if('quita' in t.dataset){if(t.dataset.seguro){delete V[id];guarda();foto(id,null).catch(()=>{});ficha(id)}else{t.dataset.seguro=1;t.textContent='¿Seguro? Toca otra vez'}}};
}

/* ---------- desbloqueo ---------- */
let audio;
function suena(r){if(!AJ.sonido)return;try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();audio.resume();
 const notas=[523,659,784,1047,1319,1568,2093].slice(0,3+Math.min(r,4));
 notas.forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+.55+i*.09;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.7);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.75)})}catch(_){}}
function chispas(cv,color,n){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=cv.getContext('2d'),W=cv.width=cv.clientWidth,H=cv.height=cv.clientHeight,col=[color,'#D6A95A','#2EB6A4','#fff'];
 const p=Array.from({length:n},(_,i)=>{const a=Math.random()*6.283,v=3+Math.random()*9;return {x:W/2,y:H*.36,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3,s:3+Math.random()*5,c:col[i%4],g:Math.random()*6}});
 let t=0;(function paso(){c.clearRect(0,0,W,H);if(++t>130||!cv.isConnected)return;for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vx*=.96;q.vy=q.vy*.96+.25;c.globalAlpha=Math.max(0,1-t/130);c.fillStyle=q.c;c.fillRect(q.x,q.y,q.s,q.s*(.4+Math.abs(Math.sin(q.g+t/8))))}requestAnimationFrame(paso)})()}
function desbloquea(id){
 if(V[id])return;
 const e=BY[id],antes=xp(),ra=rango(antes),la=new Set(logrados().map(l=>l.n));
 V[id]={t:Date.now(),i:AJ.isla||''};guarda();
 const ahora=xp(),rd=rango(ahora),nuevos=logrados().filter(l=>!la.has(l.n)),r=e[14];
 const d=document.createElement('div');d.id='cel';d.className='r'+r;d.setAttribute('role','dialog');d.setAttribute('aria-label','Cromo desbloqueado');
 d.innerHTML=`<div class="rayos"></div><canvas></canvas><div class="tit"><span class="chipr">${RZ[r][0]}</span><br>¡Cromo nuevo!</div>
 <div class="escena"><div class="carta"><div class="cara"><img src="${img(e)}" alt=""><div class="pie"><span class="mono" style="color:#ffd97a">Nº ${e.num}</span><br>${esc(e[3])}</div></div><div class="cara dorso">?</div></div></div>
 <div class="info"><div class="xp">+${RZ[r][1]} XP</div><div class="bar"><i id="celbar" style="width:${ra.pct}%"></i></div><span class="mono">${rd.nombre} · ${vistas().length} de ${E.length}</span>
 ${rd.i>ra.i?`<div class="premio">¡Subes a ${rd.nombre}!</div>`:''}${nuevos.map(l=>`<div class="premio">Logro: ${l.n}</div>`).join('')}
 <div class="islas">${ISLAS.map(i=>`<button data-isla="${i}" aria-pressed="${V[id].i===i}">${i}</button>`).join('')}</div></div>
 <div class="sec"><button class="btn" data-env>Enviar cromo</button><button class="btn oro" data-ok>Seguir</button></div>`;
 document.body.appendChild(d);
 suena(r);setTimeout(()=>{if(!d.isConnected)return;chispas(d.querySelector('canvas'),getComputedStyle(d).getPropertyValue('--rz'),40+r*35);if(navigator.vibrate)navigator.vibrate(r>2?[60,50,60,50,160]:[40,40,80]);$('celbar').style.width=(rd.i>ra.i?100:rd.pct)+'%'},800);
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
 g.fillStyle=col;g.font='600 28px monospace';g.fillText(RZ[e[14]][0].toUpperCase()+(V[id]?.i?' · '+V[id].i:''),56,H-82);
 g.fillStyle='#ffffffaa';g.font='22px monospace';g.fillText(src?'Cromos de Cabo Verde · foto mía':('Cromos de Cabo Verde · foto: '+(e[13][0][1].split(',')[0])).slice(0,58),56,H-44);
 const blob=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.9)),f=new File([blob],'cromo-'+e.num+'.jpg',{type:'image/jpeg'});
 try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f],text:'¡He visto: '+e[3]+'!'});return}}catch(err){if(err.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}

/* ---------- test ¿Qué es? ---------- */
const azar=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
function test(){
 const pool=azar(E.filter(e=>e[14]<=1)).slice(0,10);let i=0,ok=0;
 const paso=()=>{
  if(i===10){AJ.record=Math.max(AJ.record,ok);guarda();abreHoja(`<div class="quiz" style="text-align:center;padding-top:80px"><h1>${ok} de 10</h1><p>${ok>=8?'Ojo de experta.':ok>=5?'Vas muy bien. Otra ronda y lo bordas.':'Buen comienzo. Mira las fichas y repite.'}</p><div class="sec"><button class="btn pri" data-otra>Otra ronda</button><button class="btn" data-x>Salir</button></div></div>`)}
  else{const e=pool[i];let otros=azar(E.filter(x=>x[2]===e[2]&&x!==e));if(otros.length<3)otros=otros.concat(azar(E.filter(x=>x[1]===e[1]&&x[2]!==e[2])));
   abreHoja(`<div class="quiz"><span class="mono">PREGUNTA ${i+1} DE 10 · ${ok} ACIERTOS</span><h1>¿Qué es?</h1><img src="${img(e)}" alt="Especie a identificar">${azar([e,...otros.slice(0,3)]).map(o=>`<button class="op" data-op="${o[0]}">${esc(o[3])}</button>`).join('')}<div id="pista"></div></div>`)}
  $('hoja').onclick=ev=>{const t=ev.target.closest('button');if(!t)return;
   if('x' in t.dataset)history.back();
   else if('otra' in t.dataset)test();
   else if('sig' in t.dataset){i++;paso()}
   else if(t.dataset.op&&!$('pista').innerHTML){const e=pool[i],bien=t.dataset.op===e[0];if(bien)ok++;else t.classList.add('mal');document.querySelector(`[data-op="${e[0]}"]`).classList.add('bien');if(navigator.vibrate)navigator.vibrate(bien?30:[60,60,60]);
    $('pista').innerHTML=`<p class="nota">${esc(e[5].split(';').join(' ·'))}</p><button class="btn pri" data-sig style="width:100%;margin-top:10px">Siguiente</button>`;$('pista').scrollIntoView({block:'nearest'})}};
 };
 paso();
}

/* ---------- eventos de las pantallas ---------- */
$('nav').onclick=ev=>{const b=ev.target.closest('button');if(!b)return;pag=b.dataset.p;F.q='';pinta(true)};
$('main').onclick=ev=>{const t=ev.target.closest('button');if(!t)return;
 if(t.dataset.a)ficha(t.dataset.a);
 else if(t.dataset.g){grupo=t.dataset.g;pag='album';F.q='';pinta(true)}
 else if(t.id==='jugar')test();
 else if(t.id==='orden'){F.orden=F.orden==='f'?'r':'f';pinta()}
 else if(t.id==='cols'){AJ.cols=AJ.cols===3?2:AJ.cols===2?4:3;guarda();pinta()}
 else if(t.id==='son'){AJ.sonido=!AJ.sonido;guarda();pinta()}
 else if(t.id==='copia'){const s=JSON.stringify({cabo:1,v:V});$('txt').hidden=false;$('txt').value=s;$('txt').select();navigator.clipboard?.writeText(s).then(()=>$('msg').textContent='Copiada. Pégala en un mensaje para guardarla.',()=>$('msg').textContent='Mantén pulsado el texto y cópialo.')}
 else if(t.id==='resta'){$('txt').hidden=$('aplica').hidden=false;$('txt').value='';$('txt').focus();$('msg').textContent='Pega aquí tu copia.'}
 else if(t.id==='aplica'){try{const o=JSON.parse($('txt').value);if(!o.cabo)throw 0;let n=0;for(const k in o.v)if(BY[k]&&!V[k]&&o.v[k].t>0){V[k]={t:+o.v[k].t,i:ISLAS.includes(o.v[k].i)?o.v[k].i:''};n++}guarda();pinta();$('msg').textContent='Recuperados '+n+' cromos.'}catch(_){$('msg').textContent='Ese texto no es una copia de esta app. Cópiala entera y vuelve a pegarla.'}}
};
$('main').oninput=ev=>{if(ev.target.id==='q'){F.q=ev.target.value;$('rej').innerHTML=rejilla()}else if(ev.target.id==='ver'){F.ver=ev.target.value;$('rej').innerHTML=rejilla()}};

/* ---------- descarga completa: cada foto se guarda en el móvil; si se corta, sigue al volver ---------- */
const estado=h=>{desc=h;if($('desc'))$('desc').innerHTML=h};
async function descarga(){
 if(!('serviceWorker' in navigator)||!window.caches){estado('Este navegador no permite usarla sin conexión.');return}
 await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});navigator.storage?.persist?.();
 const c=await caches.open('cabo-fotos'),todas=E.flatMap(e=>e[13].map(f=>'img/'+f[0]+'.webp'));
 const ya=new Set((await c.keys()).map(r=>r.url)),faltan=todas.filter(u=>!ya.has(new URL(u,location.href).href));
 let hechas=todas.length-faltan.length,fallos=0,i=0;
 const avance=()=>estado(`Descargando fotos para usarla sin conexión: ${hechas} de ${todas.length}. No la cierres todavía.<progress max="${todas.length}" value="${hechas}"></progress>`);
 if(faltan.length){avance();await Promise.all([1,2,3,4,5,6].map(async()=>{while(i<faltan.length){const u=faltan[i++];try{await c.add(u);hechas++}catch(_){fallos++}avance()}}))}
 await navigator.serviceWorker.ready;
 estado(fallos?`Faltan ${fallos} fotos. Vuelve a abrir la app con conexión para terminar.`:'✓ Todo descargado: ya funciona sin conexión.');
}
pinta();
descarga().catch(()=>estado('No se ha podido descargar todo. Abre la app otra vez con conexión.'));
