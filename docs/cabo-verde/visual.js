'use strict';
/* ---------- siluetas: aves (de AveDex) y mar (propias), todas mirando a la izquierda ---------- */
const MAR={ /* [ancho, alto, trazado, qué medida es la talla: 'w' o 'h'] */
pez:[100,52,'M2 27C14 8 36 2 56 9L68 4 66 13C73 17 78 21 82 23L98 8C95 20 95 33 99 45L82 30C74 37 64 43 52 45L46 51 42 45C26 44 12 38 2 27Z','w'],
largo:[100,26,'M1 13C14 6 34 4 54 6L62 2 66 7C74 8 80 10 85 11L98 2C95 9 95 17 99 24L85 15C70 21 48 23 30 21C18 20 8 17 1 13Z','w'],
plano:[100,62,'M4 33C16 10 40 2 62 8C74 12 82 20 85 27L98 19C96 29 96 37 99 46L85 37C80 50 66 60 46 59C26 58 12 48 4 33Z','w'],
morena:[100,34,'M1 13C6 6 16 5 24 9C36 15 42 4 56 4C72 4 78 22 99 20C86 30 70 30 60 20C52 14 46 16 40 22C30 30 16 26 10 19L4 18 11 15Z','w'],
tiburon:[100,42,'M1 24C12 17 28 14 42 14L53 1C54 8 57 13 60 16C70 17 78 20 85 22L99 6 93 24 98 36 84 28C76 29 68 30 62 30L58 37 52 31C44 32 38 32 34 31L22 41 24 30C14 29 6 27 1 24Z','w'],
manta:[100,66,'M8 30C24 27 34 16 46 2C52 16 62 24 78 29L99 33 78 36C62 41 52 50 46 64C34 49 24 37 8 34L1 38 6 32 1 26Z','w'],
tortuga:[100,62,'M2 27C4 20 12 18 19 22C27 8 46 3 61 8C73 12 81 20 84 29L97 31 85 36C80 40 74 42 68 42L76 56C68 56 60 50 56 44C50 45 42 44 36 42L14 60C14 48 20 40 28 37C24 36 20 33 18 31C11 35 4 33 2 27Z','w'],
delfin:[100,42,'M1 27L12 22C18 14 28 10 40 10L52 1C52 6 54 10 57 12C70 15 80 22 88 26L99 17C96 24 96 26 98 27C96 28 96 32 99 39L87 31C76 34 62 34 50 32L40 41C38 37 38 34 39 31C28 30 18 29 12 27Z','w'],
ballena:[100,36,'M1 21C3 8 20 4 38 6C56 8 70 14 86 18L99 8C97 15 96 18 94 20C97 22 98 25 99 31L86 24C74 30 56 33 40 33L32 35 22 31C12 29 3 26 1 21Z','w'],
pulpo:[100,92,'M50 2C68 2 78 16 76 32C75 40 72 45 72 50C78 58 88 56 96 50C94 64 82 68 72 66C76 76 86 80 94 80C84 90 68 84 62 70C62 80 60 90 52 91C54 82 52 74 50 68C48 74 46 82 48 91C40 90 38 80 38 70C32 84 16 90 6 80C14 80 24 76 28 66C18 68 6 64 4 50C12 56 22 58 28 50C28 45 25 40 24 32C22 16 32 2 50 2Z','h'],
jibia:[100,46,'M1 22L14 16 4 12 17 13C20 8 26 6 30 9C46 2 76 4 92 14C97 18 99 22 99 24C97 27 92 32 84 35C68 43 44 42 30 36C26 39 20 37 17 32L2 34 14 28Z','w'],
cangrejo:[100,66,'M30 26C38 20 62 20 70 26C80 22 80 14 76 8L84 14 86 2C96 6 98 18 90 26L76 34 92 40 98 52 88 44 74 42 86 54 88 65 80 55 66 46C58 52 42 52 34 46L20 55 12 65 14 54 26 42 12 44 2 52 8 40 24 34 10 26C2 18 4 6 14 2L16 14 24 8C20 14 20 22 30 26Z','w'],
langosta:[100,48,'M1 2C18 8 28 16 34 22C44 18 58 18 66 22C76 22 86 26 90 30L99 26 96 36 99 46 88 39C82 36 74 36 68 36L64 46 60 37 52 46 49 37 40 45 39 36C32 36 26 33 24 29L4 36 22 25C20 22 12 12 1 2Z','w'],
estrella:[100,96,'M50 2C54 2 60 30 63 35C69 36 97 34 98 38C99 42 74 57 72 62C73 68 84 92 81 94C78 96 56 77 50 76C44 77 22 96 19 94C16 92 27 68 28 62C26 57 1 42 2 38C3 34 31 36 37 35C40 30 46 2 50 2Z','w'],
erizo:[100,100,'M50 0L55 27 71 6 64 31 87 18 72 38 98 35 75 47 100 54 74 56 94 73 69 64 82 90 61 69 62 98 51 72 40 99 39 70 18 90 31 64 6 74 26 56 0 54 25 46 2 34 28 38 13 17 36 31 29 5 45 27Z','w'],
medusa:[100,100,'M50 3C78 3 94 24 94 44C86 40 80 40 74 46C68 40 60 40 56 46C52 40 46 40 42 46C36 40 28 40 24 46C20 40 12 40 6 44C6 24 22 3 50 3ZM22 50C28 66 14 78 22 96 26 80 36 66 28 50ZM46 50C52 68 38 80 46 98 50 82 60 68 52 50ZM70 50C76 66 64 78 72 94 74 80 84 66 76 50Z','h'],
babosa:[100,44,'M3 34C8 24 16 20 20 20L14 6 24 17 28 4 30 18C44 14 58 16 70 22L72 8 77 20 84 10 82 24C90 28 96 33 99 40C70 43 30 43 3 34Z','w'],
pepino:[100,30,'M2 18C4 8 16 6 26 8L30 3 36 8 46 6 50 2 56 7 66 7 72 3 76 9C90 10 98 14 98 19C96 28 78 28 50 28C24 28 3 28 2 18Z','w'],
caballito:[54,100,'M20 4L28 10C38 8 46 16 44 28C42 36 34 40 38 48C48 62 42 76 32 82C24 88 26 96 34 94C40 92 36 84 30 88C38 80 48 88 42 96C32 104 16 98 18 86C20 76 30 72 30 62C28 52 16 50 16 38C16 30 22 26 22 22L4 22 3 16 22 13Z','h'],
anemona:[100,80,'M30 78C32 64 34 52 34 46C22 46 8 36 6 22C16 24 26 30 34 40C30 28 26 16 28 4C36 12 42 24 44 38C46 24 50 10 58 2C62 14 58 28 54 40C62 26 72 16 86 12C84 26 74 36 64 44C74 40 86 40 96 46C86 54 74 54 66 50C66 58 68 68 70 78Z','w'],
buzo:[60,100,'M30 1C36 1 40 6 40 12C40 18 36 22 30 22C24 22 20 18 20 12C20 6 24 1 30 1ZM18 25H42C48 25 52 29 52 35L56 60 49 62 43 39 42 62 45 96H35L31 68H29L25 96H15L18 62 17 39 11 62 4 60 8 35C8 29 12 25 18 25Z','h'],
mano:[70,100,'M22 99L20 80C12 72 6 62 2 52C0 46 8 43 12 49L20 60 17 18C17 11 26 10 27 17L31 46 32 7C32 0 42 0 42 7L43 46 48 12C49 5 58 6 57 13L55 49 61 28C63 22 70 24 69 30L63 68C61 80 56 86 54 99Z','h']
};
const formaMar=e=>{const i=e[0],g=i.split('_')[0],s=e[2];
 if(/Muraena|Gymnothorax|Echidna|Enchelycore|Myrichthys|Ophichthus/.test(g))return 'morena';
 if(g==='Hippocampus')return 'caballito';if(g==='Bothus')return 'plano';
 if(/Mobula|Aetobatus|Taeniurops|Bathytoshia/.test(g))return 'manta';
 if(/Negaprion|Ginglymostoma|Rhizoprionodon|Carcharhinus|Sphyrna|Rhincodon/.test(g))return 'tiburon';
 if(s==='Tortugas')return 'tortuga';if(/Megaptera|Physeter/.test(g))return 'ballena';if(s==='Delfines y ballenas')return 'delfin';
 if(/Octopus|Callistoctopus/.test(g))return 'pulpo';if(g==='Sepia')return 'jibia';
 if(/Panulirus|Scyllarides|Lysmata/.test(g))return 'langosta';
 if(s==='Cangrejos, langostas y gambas')return 'cangrejo';
 if(s==='Estrellas y erizos')return /Diadema|Eucidaris|Arbacia|Paracentrotus/.test(g)?'erizo':'estrella';
 if(/Isostichopus|Euapta|Hermodice/.test(g))return 'pepino';
 if(s==='Babosas de mar')return 'babosa';
 if(g==='Anemonia')return 'anemona';if(s==='Medusas y anémonas')return 'medusa';
 const f=(window.RASGOS[i]||[])[1];return f==='l'?'largo':f==='f'?'plano':'pez'};
/* {w,h,d} + cuántas tallas mide de ancho (fw) y de alto (fh) */
function silueta(e){
 if(e[1]==='aves')return window.SIL.f[window.SIL.e[e[0]]];
 return mar(formaMar(e));
}
function mar(k){const [w,h,d,m]=MAR[k];return {w,h,d,fw:m==='w'?1:w/h,fh:m==='h'?1:h/w}}
const svgSil=(s,extra='')=>`<svg viewBox="0 0 ${s.w} ${s.h}" ${extra} fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="${s.d}"/></svg>`;

/* ---------- tamaño a escala ---------- */
const metros=c=>c>=100?(Math.round(c/10)/10+'').replace('.',',')+' m':Math.round(c)+' cm';
function tamano(e){
 const cm=talla(e);if(!cm)return '';
 let items,frase;
 const yo={n:'Este',cm,s:silueta(e),yo:1,l:e[7].replace(' sin la cola','')};
 if(e[1]==='aves'){
  const R=window.SIL.ref.filter(r=>r.id!==e[0]),menor=R.filter(r=>r.cm<=cm).pop(),mayor=R.find(r=>r.cm>cm);
  const de_=r=>({n:r.corto,cm:r.cm,s:window.SIL.f[r.id],l:r.cm+' cm'});
  items=[menor&&de_(menor),yo,mayor&&de_(mayor)].filter(Boolean);
  const casi=R.find(r=>Math.abs(r.cm-cm)/cm<=.08),un=r=>r.art+' '+r.n.toLowerCase();
  frase=casi?'Como '+un(casi):menor&&mayor?'Entre '+un(menor)+' y '+un(mayor):mayor?'Más pequeña que '+un(mayor):'Más grande que '+un(menor);
 }else{
  const mano={n:'Tu mano',cm:19,s:mar('mano'),l:'19 cm'},buzo={n:'Una persona',cm:170,s:mar('buzo'),l:'1,7 m'};
  items=[cm<=60?mano:buzo,yo];
  frase=cm<=14?'Cabe en la mano':cm<=25?'Como tu mano':cm<=60?'Como tu antebrazo':cm<=120?'Como media persona':cm<=230?'Como una persona':'Mucho más grande que tú';
 }
 const anc=x=>x.cm*x.s.fw,alt=x=>x.cm*x.s.fh;
 const hmax=Math.max(...items.map(alt)),suma=items.reduce((a,x)=>a+anc(x),0),k=Math.min(96/hmax,300/suma);
 return `<section class="bloque"><h4>Tamaño</h4><p class="frase">${frase}</p><div class="escala">${items.map(x=>`<figure class="${x.yo?'yo':''}"><div>${svgSil(x.s,`width="${Math.max(3,anc(x)*k).toFixed(1)}" height="${Math.max(3,alt(x)*k).toFixed(1)}" preserveAspectRatio="xMidYMax meet"`)}</div><figcaption><b>${x.n}</b>${x.l}</figcaption></figure>`).join('')}</div></section>`;
}

/* ---------- qué hace: una estampa por comportamiento ---------- */
const olas=(y,c,o=1)=>`<path d="M0 ${y}q10 -5 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0V110H0Z" fill="${c}" opacity="${o}"/>`;
const CIELO='<rect width="160" height="110" fill="url(#cielo)"/>',FONDO='<rect width="160" height="110" fill="url(#agua)"/>';
const roca=d=>`<path d="${d}" fill="#4a4038"/>`,alga=x=>`<path d="M${x} 110q-9-18 0-30t-2-30q12 14 5 30t3 30z" fill="#2f9e68"/>`;
function estampa(k,e){
 const ave=e[1]==='aves',s=silueta(e);
 /* la silueta se encaja en una caja y se apoya por abajo */
 const pon=(x,y,w,h,c,f=s,al='xMidYMax')=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${f.w} ${f.h}" preserveAspectRatio="${al} meet" fill="${c}" fill-rule="evenodd"><path d="${f.d}"/></svg>`;
 const vuelo=()=>{const k_=window.SIL.e[e[0]];return ['pardela','vencejo','charran','rabihorcado','rabijunco','paino','milano','gavilan'].includes(k_)?s:window.SIL.f[/aguila|buho|halcon|alimoche/.test(k_)?'planeo':'gaviotavuelo']};
 const NEGRO='#14201c',ORO='#ffd27a';let b;
 if(k==='s')b=CIELO+'<path d="M0 84q50-8 160-2v28H0Z" fill="#c9a56b"/><g fill="#9b7b4a"><circle cx="30" cy="94" r="2"/><circle cx="124" cy="92" r="3"/><circle cx="90" cy="102" r="2"/></g>'+pon(40,28,80,58,NEGRO);
 else if(k==='o')b=CIELO+olas(80,'#3a93a8')+'<path d="M96 110q20-30 64-32v32Z" fill="#c9a56b"/>'+pon(34,22,82,66,NEGRO)+olas(88,'#3a93a8',.75);
 else if(k==='a')b=CIELO+olas(72,'#2f7f9b')+pon(38,30,84,50,NEGRO)+olas(77,'#2f7f9b')+olas(92,'#256781');
 else if(k==='m')b=CIELO+olas(84,'#2f7f9b')+olas(96,'#256781')+pon(30,18,100,50,NEGRO,vuelo(),'xMidYMid');
 else if(k==='p'&&ave)b=CIELO+olas(80,'#2f7f9b')+`<g transform="rotate(-48 80 46)">${pon(48,22,64,48,NEGRO,vuelo(),'xMidYMid')}</g><path d="M50 80l-8-12M56 80l-2-16M62 80l6-11" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
 else if(k==='c')b=CIELO+'<g fill="#fff" opacity=".8"><ellipse cx="32" cy="28" rx="20" ry="8"/><ellipse cx="128" cy="62" rx="22" ry="8"/></g><path d="M0 110V92l30-14 26 12 34-20 30 22 40-12v30Z" fill="#7a9a5a"/>'+pon(42,14,78,48,NEGRO,vuelo(),'xMidYMid');
 else if(k==='r')b=CIELO+'<path d="M0 82q70-8 160-20" stroke="#6b4a2b" stroke-width="7" fill="none"/><g fill="#3f8a4a"><ellipse cx="22" cy="68" rx="14" ry="7" transform="rotate(-30 22 68)"/><ellipse cx="138" cy="52" rx="16" ry="8" transform="rotate(-40 138 52)"/><ellipse cx="120" cy="80" rx="13" ry="6" transform="rotate(25 120 80)"/></g>'+pon(44,20,66,56,NEGRO);
 else if(k==='k')b=CIELO+olas(94,'#2f7f9b')+roca('M38 110L48 74l18-9 40 2 16 14 10 29Z')+pon(48,12,66,56,NEGRO);
 else if(k==='v')b=CIELO+'<path d="M16 110V80l34-20 34 20v30Z" fill="#e8d3b0"/><path d="M12 82l38-24 38 24" stroke="#b4533a" stroke-width="7" fill="none"/><path d="M92 110V70h52v40Z" fill="#8fb7c9"/><path d="M86 70h66" stroke="#5d4a3a" stroke-width="5"/>'+pon(92,30,52,39,NEGRO);
 else if(k==='n'&&ave)b='<rect width="160" height="110" fill="#111a3a"/><path d="M126 14a16 16 0 1 0 16 24 13 13 0 0 1-16-24Z" fill="#ffe9a8"/><g fill="#fff"><circle cx="20" cy="18" r="1.4"/><circle cx="60" cy="10" r="1"/><circle cx="96" cy="30" r="1.4"/><circle cx="34" cy="44" r="1"/></g>'+olas(92,'#1d2f55')+pon(34,34,86,46,'#cdd8f5',vuelo(),'xMidYMid');
 else if(k==='A')b=FONDO+'<path d="M0 84q45-10 90-2t70-3v31H0Z" fill="#c9a56b"/>'+pon(36,32,88,56,ORO);
 else if(k==='E')b=FONDO+pon(36,38,88,52,ORO)+'<path d="M0 86q45-12 90-2t70-4v30H0Z" fill="#c9a56b"/><g fill="#9b7b4a"><circle cx="30" cy="96" r="2"/><circle cx="110" cy="94" r="2.5"/></g>';
 else if(k==='G')b=FONDO+roca('M0 110V38q30-16 52 2t46 0 62 8v62Z')+'<ellipse cx="80" cy="76" rx="48" ry="27" fill="#0c1215"/>'+pon(46,52,68,46,ORO,s,'xMidYMid');
 else if(k==='R')b=FONDO+roca('M0 110V76l24-12 22 18 12 28Z')+roca('M104 110l14-30 22-6 20 14v22Z')+alga(140)+pon(34,24,90,56,ORO,s,'xMidYMid');
 else if(k==='Z')b=FONDO+'<path d="M30 0L10 110h22L48 0ZM96 0L86 110h16l8-110Z" fill="#fff" opacity=".08"/>'+pon(30,28,100,58,ORO,s,'xMidYMid');
 else if(k==='S')b=CIELO+olas(46,'#2f7f9b')+olas(52,'#1c5d78')+pon(32,36,96,50,ORO,s,'xMidYMid')+'<path d="M70 34q4-10 0-20M78 34q8-8 14-16" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
 else if(k==='B')b=FONDO+[[14,22,46],[68,12,42],[100,44,48],[40,52,54],[8,72,38],[96,78,40]].map(([x,y,w])=>pon(x,y,w,w*.6,ORO,s,'xMidYMid')).join('');
 else if(k==='V')b=FONDO+alga(20)+alga(42)+alga(120)+alga(146)+pon(40,34,80,52,ORO,s,'xMidYMid')+alga(68);
 else if(k==='P')b=CIELO+olas(70,'#2f7f9b')+roca('M0 110V88l30-12 34 8 30-10 36 12 30-6v30Z')+pon(44,34,70,46,NEGRO);
 else b='<rect width="160" height="110" fill="#0d1634"/><path d="M128 14a16 16 0 1 0 16 24 13 13 0 0 1-16-24Z" fill="#ffe9a8"/><g fill="#fff"><circle cx="20" cy="18" r="1.4"/><circle cx="66" cy="12" r="1"/></g>'+roca('M0 110V92l40-8 40 10 40-12 40 10v18Z')+pon(40,34,80,52,'#cdd8f5',s,'xMidYMid');
 return `<svg class="estampa" viewBox="0 0 160 110" role="img" aria-hidden="true">${b}</svg>`;
}
function conducta(e){const c=(window.CONDUCTA||{})[e[0]];if(!c)return '';
 return `<section class="bloque"><h4>Qué hace</h4><div class="estampas">${c.map(([k,t])=>`<figure>${estampa(k,e)}<figcaption>${esc(t)}</figcaption></figure>`).join('')}</div><p class="donde"><span aria-hidden="true">📍</span>${esc(e[8])}</p></section>`;
}

/* ---------- las pistas: recortes de cada característica ---------- */
const marcas=id=>((window.GUIA||{})[id]||{f:[]}).f.flatMap(([k,m])=>m.map((q,i)=>({k,i,x:q[0],y:q[1],t:q[2]})));
/* hasta n rasgos distintos: primero los de la primera foto */
const rasgosClave=(id,n)=>{const vistos=new Set();return marcas(id).filter(m=>!vistos.has(m.t)&&vistos.add(m.t)).slice(0,n)};
const recorte=m=>{const c=(v,a)=>Math.min(100-a,Math.max(a,v));return `<span class="recorte"><img loading="lazy" src="z/${m.k}.webp" alt="" style="transform:translate(-${c(m.x,17)}%,-${c(m.y,25)}%)"></span>`};
function pistas(e){const g=(window.GUIA||{})[e[0]];if(!g)return `<section class="bloque"><h4>Fíjate en</h4><ul>${e[5].split(';').map(t=>'<li>'+esc(t.trim())+'</li>').join('')}</ul></section>`;
 const R=rasgosClave(e[0],4);
 return `<section class="bloque"><h4>Fíjate en esto</h4><p class="frase">${esc(g.k)}</p>
 <div class="pistas">${R.map((m,n)=>`<button data-rasgo="${m.i}" data-k="${m.k}" style="--c:${COL[n%5]}">${recorte(m)}<span class="t"><b>${n+1}</b>${esc(m.t)}</span></button>`).join('')}</div>
 <h5>En las fotos <small>desliza ›</small></h5>
 <div class="carrusel">${g.f.map(([k,m])=>`<figure class="lam" data-k="${k}"><button class="foto" data-lupa="-1" aria-label="Ver la foto de cerca"><img loading="lazy" src="img/${k}.webp" alt="${esc(e[3])}">${m.map(([x,y],i)=>`<i style="left:${x}%;top:${y}%;--c:${COL[i%5]}"><b>${i+1}</b></i>`).join('')}</button></figure>`).join('')}</div></section>`;
}
/* ---------- no lo confundas: las dos, cara a cara ---------- */
function versus(e){
 const lado=(x)=>{const G=(window.GUIA||{})[x[0]];return `<div><img loading="lazy" src="${G?`img/${G.f[0][0]}.webp`:img(x)}" alt=""><b>${esc(x[3])}</b>${rasgosClave(x[0],3).map(m=>`<span class="min">${recorte(m)}<small>${esc(m.t)}</small></span>`).join('')}</div>`};
 const l=e[12].filter(([o])=>BY[o]);if(!l.length)return '';
 return `<section class="bloque"><h4>Se confunde con</h4>${l.map(([o,t])=>`<div class="versus"><p class="truco"><span>El truco</span>${t}</p><div class="cara">${lado(e)}<i aria-hidden="true">VS</i>${lado(BY[o])}</div><button class="ir" data-a="${o}">Ver ${esc(BY[o][3])} ›</button></div>`).join('')}</section>`;
}
