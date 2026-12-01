/* ===== p80: notas de voz en sitios, spots, barridos (y cada punto del barrido) + «próxima salida» ===== */
/* Datos: audios:[{id,t,text?}] en el sitio, el spot, el barrido (nota general) y cada punto del barrido (marks[].audios).
   El audio se sube como las fotos (assets) y se transcribe después con tools/audios_pendientes.py, que rellena «text».
   Sitio: prox:true = la próxima salida va ahí; sale el primero en «Por investigar» del Plan. */
var VZ={on:false,mr:null,iv:null,t0:0,ctx:null,list:{site:[],spot:[]},urls:{}};
function vzArr(ctx){
  if(ctx==='mark')return SW&&SW.m?(SW.m.audios=SW.m.audios||[]):null;
  if(ctx==='sweep')return SW&&SW.doc?(SW.doc.audios=SW.doc.audios||[]):null;
  return VZ.list[ctx]||null;
}
function vzTxt(m){var t=((m&&m.audios)||[]).map(function(a){return a&&a.text?String(a.text).trim():''}).filter(Boolean).join(' ');return t?' [Nota de voz] '+t:''}
function vzSrc(id){return VZ.urls[id]||audSrc(id)}
function vzBox(ctx,titulo){
  var arr=vzArr(ctx)||[], rec=VZ.on&&VZ.ctx===ctx;
  var h='<div class="block vzbox" id="vz-'+ctx+'"><h3>🎙 '+esc(titulo||'Notas de voz')+'</h3>';
  h+=arr.map(function(a,i){
    var u=vzSrc(a.id);
    return '<div class="vzi">'+(u?'<audio controls preload="none" src="'+u+'"></audio>':'<small class="hint">Audio guardado; se oirá cuando termine de sincronizar.</small>')+
      '<button type="button" class="btn small" data-a="vz-del" data-c="'+ctx+'" data-i="'+i+'" aria-label="Quitar nota de voz">✕</button>'+(a.text?'<p class="vzt">'+esc(a.text)+'</p>':'')+'</div>';
  }).join('');
  h+=rec?'<div class="recbox on"><span class="rdot"></span><b id="vz-time">0:00</b><button type="button" class="btn primary" data-a="vz-rec" data-c="'+ctx+'">Parar</button></div>'
        :'<button type="button" class="btn" data-a="vz-rec" data-c="'+ctx+'">🎙 Grabar nota</button>';
  h+='<small class="hint">Cuéntalo con tus palabras: luego se pasa a texto y se rellena.</small></div>';
  return h;
}
function vzRepaint(ctx){var el=document.getElementById('vz-'+ctx);if(!el)return;var tit=(el.querySelector('h3')||{}).textContent||'';el.outerHTML=vzBox(ctx,tit.replace(/^🎙\s*/,''))}
function vzStop(){if(VZ.on){try{VZ.mr.onstop=null;VZ.mr.stop()}catch(e){}clearInterval(VZ.iv);VZ.on=false}}
function vzRec(ctx){
  if(VZ.on){try{VZ.mr.stop()}catch(e){}return}
  if(!navigator.mediaDevices||!window.MediaRecorder){toast('Este navegador no puede grabar audio');return}
  if(!assets){toast('La subida de audio no está disponible en esta vista');return}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
    var mr=new MediaRecorder(st),ch=[];VZ.on=true;VZ.mr=mr;VZ.ctx=ctx;VZ.t0=Date.now();
    mr.ondataavailable=function(e){if(e.data&&e.data.size)ch.push(e.data)};
    mr.onstop=function(){
      try{st.getTracks().forEach(function(t){t.stop()})}catch(e){}
      clearInterval(VZ.iv);VZ.on=false;
      var type=mr.mimeType||'audio/webm',bl=new Blob(ch,{type:type});vzRepaint(ctx);
      if(!bl.size)return;
      assets.upload(bl,{type:type}).then(function(up){
        var arr=vzArr(ctx);if(!up||!up.id||!arr){toast('No se pudo guardar el audio');return}
        VZ.urls[up.id]=URL.createObjectURL(bl);arr.push({id:up.id,t:Date.now()});vzRepaint(ctx);
        if(ctx==='sweep'&&SW&&SW.saved)swSave();
        toast('Nota de voz guardada');
      }).catch(function(){toast('No se pudo guardar el audio. Prueba otra vez.')});
    };
    mr.start();
    VZ.iv=setInterval(function(){var el=document.getElementById('vz-time');if(el){var s=Math.round((Date.now()-VZ.t0)/1000);el.textContent=Math.floor(s/60)+':'+('0'+s%60).slice(-2)}},400);
    vzRepaint(ctx);
  }).catch(function(){toast('Sin permiso de micrófono')});
}
document.addEventListener('click',function(ev){
  var b=ev.target.closest?ev.target.closest('[data-a="vz-rec"],[data-a="vz-del"]'):null;if(!b)return;
  var a=b.getAttribute('data-a'),c=b.getAttribute('data-c');
  if(a==='vz-rec'){vzRec(c);return}
  var arr=vzArr(c);if(arr){arr.splice(+b.getAttribute('data-i'),1);vzRepaint(c);if(c==='sweep'&&SW&&SW.saved)swSave()}
});
function vzInit(ctx,doc,draft){VZ.list[ctx]=(draft&&draft.audios!==undefined?draft.audios:(doc&&doc.audios)||[]).map(function(x){return Object.assign({},x)})}
function vzStrip(arr){return (arr||[]).filter(function(a){return a&&a.id}).map(function(a){return Object.assign({},a)})}

/* sitio */
var _vzose=openSiteEditor;
openSiteEditor=function(id,draft){
  _vzose.apply(this,arguments);
  var s=id?siteOf(id):null,d=draft||{};vzInit('site',s,d);
  var st=document.getElementById('si-status'),ds=document.getElementById('si-desc');
  if(st&&!document.getElementById('si-prox')){
    var pv=d.prox!==undefined?d.prox:s?s.prox:false;
    st.closest('.field').insertAdjacentHTML('afterend','<label class="hrck"><input type="checkbox" id="si-prox"'+(pv?' checked':'')+'> <span><b>Es la próxima salida</b><small>Sale el primero en «Por investigar» del Plan.</small></span></label>');
  }
  if(ds&&!document.getElementById('vz-site'))ds.closest('.field').insertAdjacentHTML('afterend',vzBox('site','Nota de voz del sitio'));
};
var _vzrsi=readSiteForm;
readSiteForm=function(){var d=_vzrsi.apply(this,arguments),p=document.getElementById('si-prox');d.audios=vzStrip(VZ.list.site);if(p)d.prox=!!p.checked;return d};

/* spot */
var _vzosp=openSpotEditor;
openSpotEditor=function(id,draft){
  _vzosp.apply(this,arguments);
  var s=id?spots.find(function(x){return x.id===id}):null;vzInit('spot',s,draft||{});
  var n=document.getElementById('sp-notes');
  if(n&&!document.getElementById('vz-spot'))n.closest('.field').insertAdjacentHTML('afterend',vzBox('spot','Nota de voz del spot'));
};
var _vzrsp=readSpotForm;
readSpotForm=function(){var d=_vzrsp.apply(this,arguments);d.audios=vzStrip(VZ.list.spot);return d};

/* barrido: nota general y cada punto */
var _vzsfh=swFormHTML;
swFormHTML=function(){
  var h=_vzsfh.apply(this,arguments),k='<div class="block"><h3>';
  var i=h.indexOf(k,h.indexOf('sw-thumbs'));
  return i>-1?h.slice(0,i)+vzBox('mark','Nota de voz de este punto')+h.slice(i):h+vzBox('mark','Nota de voz de este punto');
};
var _vzswp=swPaint;
swPaint=function(){
  _vzswp.apply(this,arguments);
  if(!SW||SW.m)return;
  var b=document.getElementById('sw-body');if(!b||document.getElementById('vz-sweep'))return;
  var bl=b.querySelector('.block');if(bl)bl.insertAdjacentHTML('afterend',vzBox('sweep','Nota de voz del barrido'));
};

/* Plan: la próxima salida se ve a la primera */
var _vzpc=pendCard;
pendCard=function(E,P){
  var h=_vzpc.apply(this,arguments);
  if(E&&E.site&&E.site.prox)h=h.replace('<span class="pb"><b>','<span class="pb"><span class="vzprox">📍 Próxima salida</span><b>');
  return h;
};
(function(){var s=document.createElement('style');s.textContent=
'.vzbox .vzi{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:8px}.vzbox .vzi audio{flex:1;min-width:0;height:36px}.vzt{flex-basis:100%;margin:0;color:var(--muted);font-size:13px}'+
'.vzbox .recbox{margin-top:0}.vzprox{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#58a8ff;margin-bottom:2px}';
document.head.appendChild(s)})();
