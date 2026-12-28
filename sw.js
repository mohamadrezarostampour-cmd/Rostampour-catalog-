const C='rcat-v0.17.3';const F=['./','index.html','style.css','themes.css','palettes.js','catpal.js','app.js','data.js','manifest.json','login.js','mini-xlsx.js','vendor-docx.js','logo.png','ricon-512.png','img-PUMP-CF.js','img-PUMP-HC.js','img-PUMP-HDS.js','img-bearings.js','img-compressors.js','img-fasteners.js','img-gensets.js','img-grease.js','img-oil.js','img-pe.js','img-pvc.js','img-steel.js','img-valves.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
