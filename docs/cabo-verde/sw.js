const APP='cabo-app-v1',FOTOS='cabo-fotos',SHELL=['./','index.html','data.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(APP).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cabo-app-')&&x!==APP).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 /* lo guardado manda: en la playa no hay red. Las fuentes se guardan al verlas. */
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r).then(res=>{if(/fonts\.(googleapis|gstatic)/.test(r.url)){const x=res.clone();caches.open(APP).then(c=>c.put(r,x))}return res})))});
