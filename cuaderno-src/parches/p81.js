/* ===== p81: La Bitácora de La Ruta del Sargo (Tarci Ávila, nov-dic 2026) metida donde ya vive el conocimiento =====
   Libretilla (verdades, mitos, fuentes que discrepan, ajustes por situación), Libro del maestro (hipótesis contrastable con tus
   datos) y ficha del sargo / la boga. Solo lo que dicen los correos del 8, 15, 22 y 29 nov y del 3 y 6 dic; cada entrada dice de qué
   Bitácora sale. Es la opinión de un pescador con mucha experiencia, no un estudio: por eso va como fuente, con su nivel. */
LBSRC.ls={t:'La Ruta del Sargo · La Bitácora (Tarci Ávila, nov-dic 2026; experiencia de un pescador)',u:'https://larutadelsargo.com/bitacora/'};

function lsAdd(arr,id,fn){var x=arr.filter(function(e){return e.id===id})[0];if(x)fn(x)}
function lsSrc(x){if(x.src.indexOf('ls')<0)x.src.push('ls')}

/* ----- Libretilla: ideas ya existentes que la Bitácora refuerza o matiza ----- */
lsAdd(LB,'v1',function(x){lsSrc(x);x.txt+=' Tarci añade que no toda la espuma vale: hay diferencias enormes entre tipos de espuma y entre una mar aprovechable y otra con la que no deberías salir de casa (Bitácora 6-dic).'});
lsAdd(LB,'v6',function(x){lsSrc(x);x.txt+=' Un cebo excelente en un sitio puede ser mediocre en otro: Tarci cuenta que en Canarias el mejillón le decepcionó y funcionaron tacos de queso (Bitácora 22-nov).'});

/* ----- Libretilla: ideas nuevas ----- */
LB.push(
 {id:'v12',tp:'v',tit:'Antes de lanzar lejos, mira lo que tienes bajo los pies',src:['ls'],
  txt:'Estudia primero la franja que tienes delante: percebes, mejillones, cangrejos, caracolillos, grietas, agua removida. Empieza muy cerca y ábrete solo si no hay actividad o la estructura lo pide, y por una razón, no por costumbre. Caso que cuenta Tarci: un pescador buenísimo mandaba la boya a un fondo de 15–20 m sobre arena mientras las rocas bajo sus botas estaban llenas de comida; al pescar pegado a la piedra aparecieron los sargos (Bitácoras 15-nov y 3-dic).'},
 {id:'v13',tp:'v',tit:'Si mordisquean y no clavas, haz la carnada más pequeña antes de cambiar otras cosas',src:['ls'],
  txt:'Anzuelo pequeño y un trocito bien presentado: de un langostino salen 4–5 carnadas. Además es más fácil presentarla natural con montajes finos (menos peso, menos resistencia). Caso: mismo sitio, mismos hilos y la misma caja de langostinos; uno sacó 7 sargos con carnadas pequeñas y Tarci 1 con el langostino entero en un anzuelo grande. Al achicar la carnada sacó 6 o 7 más en lo que quedaba, sin cambiar de puesta. Su lección: no confundir «esto funciona» con «esto tiene que funcionar siempre» (Bitácora 8-nov).'},
 {id:'v14',tp:'v',tit:'Lleva un cebo blando y uno duro, con funciones distintas',src:['ls'],
  txt:'El blando es el principal, el primero que pones: fácil de encarnar, suelta olor y al sargo le cuesta poco comerlo (a la morralla también). El duro aguanta más en el anzuelo cuando aparecen especies que no quieres. Pares que usa Tarci: langostino + cangrejo (el habitual), mejillón + pulpo, navaja + calamar. Con bogas no renuncies siempre al blando: a veces basta cambiar el montaje, cómo engodas o dónde trabaja el cebo; cambiar de carnada es lo más rápido. Ojo: en sus pares el mejillón es el blando, mientras que el ajuste «bogas y morralla» de esta libreta lo pone entre los duros si va atado (Bitácora 6-dic).'},
 {id:'v15',tp:'v',tit:'Mejillón: el cebo todoterreno para el sargo en el Cantábrico y la costa atlántica',src:['ls'],
  txt:'Si Tarci solo pudiera usar un cebo elegiría este: barato, fácil de conseguir, sin oxigenador ni bomba, aguanta en la nevera más de una semana y, cuando empieza a ponerse feo, muchas veces pesca incluso mejor. Va especialmente bien en jornadas itinerantes: llegas, encarnas, pruebas y sigues. Si te vas a quedar engodando una sola puesta, vigila que sus jugos llaman mucho a la morralla. Lo ha usado de Galicia a Euskadi, Portugal y Bretaña; su excepción fue Canarias (Bitácora 22-nov).'},
 {id:'v16',tp:'v',tit:'Elige el pesquero y la técnica por las condiciones de hoy, no por tu favorita',src:['ls'],
  txt:'Tarci cuenta tres jornadas con un pescador de élite en un cabo expuesto: con ~1 m de ola está precioso, con 1,5 m empieza a estar bastante pasado y ese día había unos 2,5 m. Eligió el sitio «con el corazón» porque allí había pescado mucho los días anteriores (sesgo por experiencias recientes) y se empeñó en su técnica de pesca corta con engodo: 2 peces, una chopa y 2 sargos en tres jornadas. Al final, con el maretón, 9 lances lanzando fuera con un montaje para lanzar (la pesca al pião portuguesa) dieron 7 sargos en poco más de media hora. Moraleja: desconfía de las reglas absolutas («el mejor cebo es…», «sin engodo es mejor…») y adapta tu pesca al mar, no el mar a tu pesca (Bitácora 29-nov).'},
 {id:'m8',tp:'m',tit:'«Cuando quieren picar, pican con cualquier cosa»',src:['ls'],
  txt:'A veces ocurre, pero Tarci lo llama la excusa más cómoda: si pescas, es que sabes; si no, es que no quieren. En su verano de bogas él sacaba bogas mientras otros seguían sacando sargos con algo que él aún no sabía resolver (Bitácora 6-dic).'},
 {id:'m9',tp:'m',tit:'«Con gamba o langostino vas al fin del mundo»',src:['ls'],
  txt:'Funcionan, pero también para la boga y la morralla: por eso Tarci lleva siempre un cebo duro de reserva (Bitácora 6-dic).'},
 {id:'d7',tp:'d',tit:'¿Mejillón congelado?',src:['hp','ls'],
  txt:'Esta libreta ya recoge que el fresco rinde mucho más (HayPesca). Tarci, preguntado si vale congelado, dice que vale, pero recomienda comprar una malla fresca porque cuesta «cuatro duros» y no complica nada (Bitácora 22-nov).'},
 {id:'d8',tp:'d',tit:'¿Cuánto esperar en una puesta antes de cambiar?',src:['mp','pc','hp','ls'],
  txt:'El ajuste «Sin picadas» de esta libreta habla de 30–40 minutos. Tarci, con mejillón, una puesta bien elegida y el montaje adecuado, cambia de sitio (no de cebo) si en unos 5 minutos no pasa nada (Bitácora 22-nov).'},
 {id:'d9',tp:'d',tit:'¿Cerca o lejos?',src:['ai','pn','mp','ls'],
  txt:'La mayoría de guías de esta libreta dicen cerca de la rompiente. Tarci coincide como punto de partida (empieza pegado a los pies) pero avisa de que con mar fuerte los sargos estaban fuera y salieron lanzando lejos desde una puesta alta (Bitácoras 15 y 29-nov). Depende de dónde esté la comida y de cómo esté la mar.'}
);

/* ----- Libretilla: ajustes por situación ----- */
lsAdd(LBA,'a3',function(x){lsSrc(x);x.hacer.push('Con mejillón en una puesta bien elegida, Tarci cambia de sitio (no de cebo) si en unos 5 min no pasa nada')});
lsAdd(LBA,'a4',function(x){lsSrc(x);x.hacer.splice(2,0,'Carnada más pequeña: de un langostino salen 4–5 trozos (La Ruta del Sargo)')});
lsAdd(LBA,'a5',function(x){lsSrc(x);x.hacer.splice(3,0,'Lleva siempre un cebo blando y uno duro (langostino + cangrejo, mejillón + pulpo, navaja + calamar): cambiar de carnada es lo más rápido','Con bogas no descartes el blando del todo: prueba a cambiar el montaje, cómo engodas o dónde trabaja el cebo')});
LBA.push(
 {id:'a11',ic:'🧂',tit:'Gamba o langostino curado: que dure y quede firme',src:['ls'],
  hacer:['Cúrala con 30 % de sal y 70 % de azúcar: conserva por ósmosis como la sal sola y da más consistencia','Queda con mejor textura y aroma que con solo sal, que si te pasas deja una textura peor','No hace falta pesar la gamba: ~100 g de mezcla si son pocas, 200–400 g si son muchas; lo que importa es mantener la proporción','Pruébalo primero con unas pocas (Bitácora 8-nov)']}
);

/* pie de la libretilla: ya no son solo 7 guías y una revisión científica */
var _lshtml=lbHTML;
lbHTML=function(){
  var h=_lshtml.apply(this,arguments);
  return h.replace('7 guías de pesca y una revisión científica','7 guías de pesca, una revisión científica y la bitácora de un pescador con muchas horas de agua');
};

/* ----- Libro del maestro: se puede contrastar con tus salidas ----- */
MDH.push({id:'mejillon',cat:'cebo',txt:'El mejillón rinde más sargos que otros cebos.',src:'La Ruta del Sargo · Bitácora 22-nov (Tarci Ávila: su cebo de más confianza para el sargo en el Cantábrico; opinión, sin verificar)',unit:'sargos/h',better:'higher',
  la:'Con mejillón',lb:'Con otro cebo',side:function(v){var b=(v.l.baits||[]).join(' ');if(!b)return null;return /mejill/i.test(b)?'A':'B'},num:mdSargoH,den:mdHours});

/* ----- ficha de especie ----- */
SPS.lrds=['La Ruta del Sargo · La Bitácora (Tarci Ávila, nov-dic 2026; guía, opinión)','https://larutadelsargo.com/bitacora/'];
(function(){
  var S=SPI.sargo,B=SPI.boga;
  if(S){
    (S.cebos||[]).forEach(function(c){
      if(c[0]==='Mejillón')c[1]+=' Cebo de confianza de La Ruta del Sargo en el Cantábrico: barato y aguanta más de una semana en la nevera.';
      if(c[0]==='Gamba')c[1]+=' Curada con 30 % sal y 70 % azúcar queda firme y con mejor textura (La Ruta del Sargo).';
    });
    S.mitos.push(
     {m:'«El mejillón es el cebo rey del sargo»',v:'sin verificar',n:'Es la opinión de Tarci Ávila (La Ruta del Sargo) para el Cantábrico y la costa atlántica, no un estudio. Lo comprueban tus salidas.',hyp:'mejillon'},
     {m:'«Cuando quieren picar, pican con cualquier cosa»',v:'depende',n:'A veces, pero no vale como excusa: en la misma zona unos sacaban bogas y otros seguían sacando sargos con otro montaje o cebo (La Ruta del Sargo).'}
    );
    S.err.push('Lanzar lejos por costumbre cuando tienes la roca con mejillones y percebes bajo los pies','Insistir con la carnada grande cuando solo mordisquean: prueba una más pequeña');
    S.src.push('lrds');
  }
  if(B){
    B.mitos.push({m:'«Con bogas hay que dejar los cebos blandos»',v:'depende',n:'Tarci Ávila (La Ruta del Sargo) lleva un blando y un duro; con bogas el duro aguanta más, pero muchas veces se puede seguir con el blando cambiando el montaje, cómo engodas o dónde trabaja el cebo.'});
    B.src.push('lrds');
  }
})();
