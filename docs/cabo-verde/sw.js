const APP='cabo-app-v13',FOTOS='cabo-fotos',SHELL=['./','index.html','data.js','app.js','rasgos.js','guia.js','siluetas.js','conducta.js','visual.js','app.css','fraunces-latin-600-normal.woff2','fraunces-latin-800-normal.woff2','spline-sans-mono-latin-400-normal.woff2','spline-sans-mono-latin-600-normal.woff2','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(APP).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cabo-app-')&&x!==APP).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 /* lo guardado manda: en la playa no hay red */
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>h||fetch(e.request)))});
