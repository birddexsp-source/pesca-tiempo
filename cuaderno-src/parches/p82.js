/* ===== p82: Historial de partes de Windy y «antes de cada salida» (Capturas → Historial) =====
   Usa los docs de la colección forecast (uno por día, el último parte visto de ese día) y las salidas/capturas.
   Para cada salida: ola/viento del día y de los 3 días previos, días seguidos de mucha mar, última mar ≥3 m,
   agua, alga y peces. Los valores de días pasados son PREVISIÓN (GFS27), no medición. */
var HI={site:''};
function hiDay(iso){
  var f=forecast.find(function(x){return x.date===iso});
  if(!f||!f.samples||!f.samples.length)return null;
  var s=f.samples,n=s.length,sum=function(k){return s.reduce(function(a,x){return a+(+x[k]||0)},0)};
  var tides=(f.tides||[]).slice().sort(function(a,b){return String(a.t).localeCompare(String(b.t))});
  return {iso:iso,wmean:sum('wave')/n,wmax:Math.max.apply(null,s.map(function(x){return +x.wave||0})),per:sum('period')/n,
    perMax:Math.max.apply(null,s.map(function(x){return +x.period||0})),wind:sum('wind')/n,gmax:Math.max.apply(null,s.map(function(x){return +x.gust||0})),tides:tides,src:f.src||''};
}
function hiAdd(iso,k){var d=dateOf(iso);d.setDate(d.getDate()+k);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function hiCol(w){return w<1.2?'#4fb286':w<2?'#58a8ff':w<3?'#e8b64c':'#e0644f'}
function hiFish(t){var n=0;catches.forEach(function(c){if(c.tripId!==t.id)return;(c.items||[]).forEach(function(i){if(i.st!=='esc')n+=(+i.n||1)})});return n}
function hiAlga(t){var a=false;(t.stops||[]).forEach(function(s){if(s.alga==='mucha'||(s.tags||[]).indexOf('Mucha alga')>-1)a=true});return a}
function hiAgua(t){var v=null;(t.eventos||[]).forEach(function(e){if(e&&e.type==='agua'&&e.v)v=e.v});return v}
function hiPre(t){
  var out={d:[],run:0,last:null,miss:0},k,x,run=true;
  for(k=1;k<=3;k++){out.d.push(hiDay(hiAdd(t.date,-k)))}
  for(k=1;k<=14;k++){
    x=hiDay(hiAdd(t.date,-k));
    if(!x){if(k<=3)out.miss++;run=false;continue}
    if(run&&x.wmax>=2.5)out.run++;else run=false;
    if(!out.last&&x.wmax>=3)out.last={k:k,w:x.wmax};
  }
  return out;
}
function hiFmt(x){return x?num(x.wmean,1)+'/'+num(x.wmax,1)+' m':'—'}
function hiTide(x){
  if(!x||!x.tides.length)return '';
  return x.tides.map(function(e){return (e.k==='high'?'▲':'▼')+String(e.t).slice(11,16)+' '+num(e.h,1)}).join(' · ');
}
function hiRow(x,fut,trips0){
  var w=x.wmax,pct=Math.min(100,Math.round(w/4*100)),tr=trips0.map(function(t){
    var a=hiAlga(t),n=hiFish(t);
    return '<div class="hitr">🎣 '+esc(t.siteName||'Salida')+' · <b>'+n+(n===1?' pez':' peces')+'</b>'+(a?' <span class="hialga">alga</span>':'')+'</div>';
  }).join('');
  return '<div class="hirow'+(fut?' fut':'')+'"><div class="hid"><b>'+esc(dayLabel(x.iso))+'</b><small>'+esc(dparts(x.iso).d+' '+dparts(x.iso).m)+'</small></div>'+
    '<div class="hib"><div class="hibar"><i style="width:'+pct+'%;background:'+hiCol(w)+'"></i></div>'+
    '<div class="hiv"><span>Ola <b>'+num(x.wmean,1)+'</b>/'+num(x.wmax,1)+' m · '+num(x.per,0)+' s</span><span>Viento '+num(x.wind,0)+' · racha '+num(x.gmax,0)+' km/h</span></div>'+
    '<small class="hit">'+esc(hiTide(x))+'</small>'+tr+'</div></div>';
}
function hiTripCard(t){
  var p=hiPre(t),own=hiDay(t.date),n=hiFish(t),al=hiAlga(t),ag=hiAgua(t);
  var chips=['D-1','D-2','D-3'].map(function(l,i){var x=p.d[i];return '<span class="hic" style="border-color:'+(x?hiCol(x.wmax):'var(--line)')+'"><small>'+l+'</small><b>'+hiFmt(x)+'</b></span>'}).join('');
  var info=[];
  info.push(p.run?p.run+(p.run===1?' día':' días')+' seguidos ≥2,5 m antes':'sin racha previa ≥2,5 m');
  info.push(p.last?'última mar ≥3 m: hace '+p.last.k+(p.last.k===1?' día':' días')+' ('+num(p.last.w,1)+' m)':'sin mar ≥3 m en los 14 días previos con parte');
  if(p.miss)info.push('faltan '+p.miss+' d de parte entre los 3 previos');
  var badges=(ag?'<span class="hib2">Agua · '+esc(ag)+'</span>':'')+(al?'<span class="hialga">Mucha alga</span>':'')+(n===0?'<span class="hib2 cero">Sin picadas</span>':'');
  return '<div class="block hitrip"><div class="hth"><b>'+esc(longDate(t.date))+'</b><span>'+esc(t.siteName||'')+(t.mode?' · '+esc(t.mode):'')+'</span><em>'+n+(n===1?' pez':' peces')+'</em></div>'+
    '<div class="hirw"><small>Ese día</small><b>'+hiFmt(own)+'</b>'+(own?'<small>viento '+num(own.wind,0)+' · racha '+num(own.gmax,0)+'</small>':'')+'</div>'+
    '<div class="hichips">'+chips+'</div><p class="hinf">'+esc(info.join(' · '))+'</p>'+(badges?'<div class="hibd">'+badges+'</div>':'')+'</div>';
}
function hiLectura(tr){
  var rows=tr.map(function(t){var p=hiPre(t);return {t:t,n:hiFish(t),al:hiAlga(t),storm:!!(p.d[0]&&p.d[0].wmax>=3),known:!!p.d[0]}}).filter(function(r){return r.known});
  if(!rows.length)return '';
  function grp(f){var g=rows.filter(f);return {c:g.length,fish:g.reduce(function(a,r){return a+r.n},0),zero:g.filter(function(r){return r.n===0}).length}}
  function line(tit,g){return '<tr><td>'+esc(tit)+'</td><td>'+g.c+'</td><td>'+g.fish+'</td><td>'+g.zero+'</td></tr>'}
  return '<div class="block"><h3>Lectura rápida</h3><table class="hit2"><tr><th></th><th>Salidas</th><th>Peces</th><th>Sin picadas</th></tr>'+
    line('Mar ≥3 m el día anterior',grp(function(r){return r.storm}))+line('Sin temporal el día anterior',grp(function(r){return !r.storm}))+
    line('Con mucha alga',grp(function(r){return r.al}))+line('Sin alga anotada',grp(function(r){return !r.al}))+'</table>'+
    '<p class="hint">Muestra pequeña: es una pista, no una prueba. Los días pasados son la previsión de Windy (GFS27), no mediciones. Si te falta un parte, manda las capturas y se completa.</p></div>';
}
function renderHistorial(){
  var seg='<div class="seg s3"><button data-a="capview" data-v="capturas" aria-pressed="false">Capturas</button><button data-a="capview" data-v="especies" aria-pressed="false">Especies</button><button data-a="capview" data-v="historial" aria-pressed="true">Historial</button></div>';
  var today=todayISO(),days=forecast.map(function(f){return f.date}).filter(function(d){return d&&/^\d{4}-\d\d-\d\d$/.test(d)}).sort().reverse();
  var byDate={};trips.forEach(function(t){(byDate[t.date]=byDate[t.date]||[]).push(t)});
  var tr=trips.filter(function(t){return t.date}).slice();
  var names=[];tr.forEach(function(t){var n=t.siteName||'';if(n&&names.indexOf(n)<0)names.push(n)});
  names.sort(function(a,b){return a.localeCompare(b,'es')});
  if(HI.site&&names.indexOf(HI.site)<0)HI.site='';
  var chips='<div class="hisite"><button type="button" data-a="hi-site" data-s="" aria-pressed="'+(!HI.site)+'">Todos</button>'+names.map(function(n){return '<button type="button" data-a="hi-site" data-s="'+esc(n)+'" aria-pressed="'+(HI.site===n)+'">'+esc(n)+'</button>'}).join('')+'</div>';
  if(HI.site)tr=tr.filter(function(t){return t.siteName===HI.site});
  var h=seg+chips+(HI.site?'<p class="hint">Cada sitio se «toma» con una mar distinta (a unos les basta 1 m, a otros 3 m): compara las salidas de un mismo sitio, no entre sitios.</p>':'<p class="hint">Consejo: filtra por sitio; cada sitio se toma con una mar distinta, así que mezclarlos confunde.</p>');
  h+=hiLectura(tr);
  h+='<h3 class="hih">Antes de cada salida</h3>'+(tr.length?tr.map(hiTripCard).join(''):'<div class="notice">Aún no hay salidas.</div>');
  var fut=days.filter(function(d){return d>=today}).reverse(),pas=days.filter(function(d){return d<today});
  h+='<h3 class="hih">Partes de Windy · '+days.length+' días</h3>';
  if(fut.length)h+='<div class="block hilist"><h4>Próximos días (previsión)</h4>'+fut.map(function(d){var x=hiDay(d);return x?hiRow(x,true,[]):''}).join('')+'</div>';
  h+='<div class="block hilist"><h4>Días pasados</h4>'+pas.slice(0,14).map(function(d){var x=hiDay(d);return x?hiRow(x,false,byDate[d]||[]):''}).join('')+
    (pas.length>14?'<details><summary>Ver '+(pas.length-14)+' días más antiguos</summary>'+pas.slice(14).map(function(d){var x=hiDay(d);return x?hiRow(x,false,byDate[d]||[]):''}).join('')+'</details>':'')+'</div>';
  return '<section class="qcl">'+h+'</section>';
}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-a="hi-site"]');if(!b)return;HI.site=b.getAttribute('data-s')||'';renderMain()},true);
var _hirc=renderCapturas;
renderCapturas=function(){
  if(capView==='historial')return renderHistorial();
  var h=_hirc.apply(this,arguments);
  if(capView==='especies')return h;
  return h.replace('<div class="seg">','<div class="seg s3">').replace(/(<button data-a="capview" data-v="especies"[^>]*>Especies<\/button>)/,'$1<button data-a="capview" data-v="historial" aria-pressed="false">Historial</button>');
};
(function(){
  var s=document.createElement('style');s.textContent=
'.hisite{display:flex;gap:6px;overflow-x:auto;padding:10px 0 4px}.hisite button{flex:none;border:1px solid var(--line);background:var(--surface);color:var(--muted);border-radius:999px;padding:7px 13px;font:600 13px var(--display)}.hisite button[aria-pressed="true"]{background:var(--accent);color:var(--accent-ink);border-color:transparent}'+
'.seg.s3{grid-template-columns:repeat(3,1fr)}.hih{margin:18px 4px 8px;font:700 15px var(--display)}'+
'.hit2{width:100%;border-collapse:collapse;font-size:13px}.hit2 th{font:600 11px var(--mono);color:var(--muted);text-align:right;padding:4px 6px}.hit2 th:first-child,.hit2 td:first-child{text-align:left}.hit2 td{padding:6px;text-align:right;border-top:1px solid var(--line)}'+
'.hitrip .hth{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin-bottom:8px}.hitrip .hth span{color:var(--muted);font-size:13px}.hitrip .hth em{margin-left:auto;font-style:normal;font-weight:700}'+
'.hirw{display:flex;align-items:baseline;gap:10px;margin-bottom:8px}.hirw small{color:var(--muted)}'+
'.hichips{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.hic{border:2px solid var(--line);border-radius:12px;padding:6px 8px;display:flex;flex-direction:column;background:var(--surface2)}.hic small{color:var(--muted);font:600 10.5px var(--mono)}.hic b{font-size:12.5px}'+
'.hinf{margin:8px 0 0;font-size:12.5px;color:var(--muted)}.hibd{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.hib2,.hialga{font:600 11px var(--mono);padding:3px 8px;border-radius:999px;border:1px solid var(--line);background:var(--surface2);color:var(--muted)}.hialga{color:#7bd389;border-color:#7bd38966}.hib2.cero{color:#e0644f;border-color:#e0644f66}'+
'.hilist h4{margin:0 0 8px;font:700 12px var(--mono);color:var(--muted);text-transform:uppercase;letter-spacing:.05em}.hirow{display:grid;grid-template-columns:54px 1fr;gap:10px;padding:9px 0;border-top:1px solid var(--line)}.hirow.fut{opacity:.85}'+
'.hid{display:flex;flex-direction:column}.hid small{color:var(--muted);font-size:11.5px}.hibar{height:6px;border-radius:3px;background:var(--surface2);overflow:hidden}.hibar i{display:block;height:100%}'+
'.hiv{display:flex;flex-wrap:wrap;gap:2px 12px;margin-top:5px;font-size:12.5px}.hit{display:block;color:var(--muted);font-size:11.5px;margin-top:3px}.hitr{margin-top:4px;font-size:12.5px}'+
'.hilist details summary{padding:10px 0;color:var(--accent);font-weight:600}';
document.head.appendChild(s)})();
