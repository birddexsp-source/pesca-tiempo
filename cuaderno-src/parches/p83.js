/* ===== p83: capa «La Ruta del Sargo · Pesqueros de Euskadi» en el mapa (pin naranja en rombo) =====
   Datos: lista pública https://larutadelsargo.com/localizacion-pesqueros/euskadi/ (nombre y coordenadas tal cual en la página).
   Son puntos de referencia ajenos: no son sitios ni spots tuyos y no entran en el Plan ni en las estadísticas. */
var RDS=[["Cabo Billano",43.436111,-2.946222,"43º26'10\"N 2º56'46.4\"W"],["Cabo Matxitxako",43.456556,-2.751639,"43º27'23.6\"N 2º45'5.9\"W"],["Cobaron",43.351861,-3.143611,"43º21'6.7\"N 3º8'37\"W"],["Ea",43.388333,-2.575944,"43º23'18\"N 2º34'33.4\"W"],["Gorliz",43.429778,-2.951278,"43º25'47.2\"N 2º57'4.6\"W"],["Hondarribia 1",43.389444,-1.801861,"43º23'22\"N 1º48'6.7\"W"],["Hondarribia 2",43.392806,-1.789806,"43º23'34.1\"N 1º47'23.3\"W"],["Igeldo 1",43.307722,-2.075972,"43º18'27.8\"N 2º4'33.5\"W"],["Igeldo 2",43.311917,-2.063972,"43º18'42.9\"N 2º3'50.3\"W"],["Igeldo 3",43.311972,-2.065278,"43º18'43.1\"N 2º3'55\"W"],["Ispáster 1",43.375194,-2.537389,"43º22'30.7\"N 2º32'14.6\"W"],["Ispáster 2",43.375083,-2.538472,"43º22'30.3\"N 2º32'18.5\"W"],["Iturraingo Erreka 1",43.381861,-1.837444,"43º22'54.7\"N 1º50'14.8\"W"],["Iturraingo Erreka 2",43.383389,-1.833194,"43º23'0.2\"N 1º49'59.5\"W"],["Jaizquibel",43.379417,-1.840806,"43º22'45.9\"N 1º50'26.9\"W"],["Karraspio",43.363083,-2.487583,"43º21'47.1\"N 2º29'15.3\"W"],["Laga 1",43.411806,-2.654583,"43º24'42.5\"N 2º39'16.5\"W"],["Laga 2",43.412056,-2.654111,"43º24'43.4\"N 2º39'14.8\"W"],["Lekeitio 1",43.366806,-2.502389,"43º22'0.5\"N 2º30'8.6\"W"],["Lekeitio 2",43.367389,-2.500167,"43º22'2.6\"N 2º30'0.6\"W"],["Muskiz",43.354806,-3.129417,"43º21'17.3\"N 3º7'45.9\"W"],["Ondárroa 1",43.323556,-2.409889,"43º19'24.8\"N 2º24'35.6\"W"],["Ondárroa 2",43.330444,-2.424111,"43º19'49.6\"N 2º25'26.8\"W"],["Ondárroa 3",43.332639,-2.429583,"43º19'57.5\"N 2º25'46.5\"W"],["Ondárroa 4",43.333861,-2.438583,"43º20'1.9\"N 2º26'18.9\"W"],["Punta Andaparri",43.355694,-2.479417,"43º21'20.5\"N 2º28'45.9\"W"],["Punta Galea 1",43.371278,-3.037111,"43º22'16.6\"N 3º2'13.6\"W"],["Punta Galea 2",43.373,-3.039111,"43º22'22.8\"N 3º2'20.8\"W"],["San Sebastián",43.323194,-2.007083,"43º19'23.5\"N 2º0'25.5\"W"],["Zarautz",43.293222,-2.152444,"43º17'35.6\"N 2º9'8.8\"W"]];
var RDSL=null;
function rdsOn(){try{return localStorage.getItem('rdsOn')!=='0'}catch(e){return true}}
function rdsSet(v){try{localStorage.setItem('rdsOn',v?'1':'0')}catch(e){}}
function rdsIcon(){
  return L.divIcon({className:'rds-pin',iconSize:[26,26],iconAnchor:[13,13],popupAnchor:[0,-12],
    html:'<span class="rds-d"><b>S</b></span>'});
}
function rdsDraw(){
  if(!LMAP)return;
  if(RDSL){try{LMAP.removeLayer(RDSL)}catch(e){}RDSL=null}
  if(!rdsOn())return;
  RDSL=L.layerGroup();
  RDS.forEach(function(p){
    var m=L.marker([p[1],p[2]],{icon:rdsIcon(),keyboard:false,zIndexOffset:100});
    m.bindPopup('<div class="rds-pop"><span class="rds-tag">La Ruta del Sargo · Pesquero</span><b>'+esc(p[0])+'</b><small>'+esc(p[3])+'</small><small>'+p[1].toFixed(5)+', '+p[2].toFixed(5)+'</small>'+
      '<a href="https://www.google.com/maps/dir/?api=1&destination='+p[1]+','+p[2]+'" target="_blank" rel="noopener">Cómo llegar</a></div>',{closeButton:false,autoPanPadding:[30,90]});
    RDSL.addLayer(m);
  });
  RDSL.addTo(LMAP);
}
var _rdssm=setupMap;
setupMap=function(){
  _rdssm.apply(this,arguments);
  if(!LMAP)return;
  try{LMAP.setMaxBounds([[42.6,-4.2],[43.8,-1.6]])}catch(e){}
  var host=document.querySelector('.mtf');
  if(host){
    var old=host.querySelector('.rds-tg');if(old)old.remove();
    var b=document.createElement('button');b.type='button';b.className='rds-tg';b.setAttribute('aria-label','Pesqueros de La Ruta del Sargo');
    var paint=function(){b.setAttribute('aria-pressed',rdsOn()?'true':'false');b.innerHTML='<span class="rds-d sm"><b>S</b></span>Sargo'};
    paint();
    b.addEventListener('click',function(e){e.stopPropagation();rdsSet(!rdsOn());paint();rdsDraw();if(rdsOn()&&LMAP.getZoom()<11)LMAP.setZoom(11)});
    host.appendChild(b);
  }
  rdsDraw();
};
(function(){var s=document.createElement('style');s.textContent=
'.rds-pin{background:none;border:0}.rds-d{display:flex;align-items:center;justify-content:center;width:22px;height:22px;margin:2px;background:#f2994a;border:2px solid #fff;border-radius:4px;transform:rotate(45deg);box-shadow:0 1px 6px rgba(0,0,0,.5)}.rds-d b{transform:rotate(-45deg);font:800 11px var(--display);color:#1b1206}'+
'.rds-d.sm{width:16px;height:16px;margin:0 8px 0 3px;border-width:1.5px;border-radius:3px}.rds-d.sm b{font-size:9px}'+
'.mtf .rds-tg{display:inline-flex;align-items:center;white-space:nowrap}.rds-tg[aria-pressed="false"] .rds-d{opacity:.4}'+
'.rds-pop{display:flex;flex-direction:column;gap:3px;min-width:150px;color:#111}.rds-pop b{font-size:15px}.rds-pop small{color:#555;font-size:11.5px}.rds-tag{color:#b8600f;font:700 10.5px var(--mono);text-transform:uppercase;letter-spacing:.04em}.rds-pop a{margin-top:4px;color:#0a6bd6;font-weight:600}';
document.head.appendChild(s)})();
