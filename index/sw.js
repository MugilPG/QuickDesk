const V='qd-v8',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','lib/pdf-lib.min.js','lib/fontkit.min.js','lib/pdf.min.js','lib/pdf.worker.min.js','lib/jszip.min.js','lib/lame.min.js','lib/mammoth.min.js','lib/docx.min.js','lib/pptxgen.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname)){e.respondWith(fetch(e.request).then(n=>{if(n.ok){const c=n.clone();caches.open(V).then(x=>x.put('index.html',c))}return n}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok&&/\/lib\/ff\//.test(e.request.url)){const c=n.clone();caches.open(V).then(x=>x.put(e.request,c))}return n})))});
