const C='rcat-v0.1.0';const F=['./','index.html','style.css','app.js','data.js','manifest.json','app/mini-xlsx.js','app/vendor-docx.js','img/logo.png','img/bvf4-hw.jpg','img/bvf4-el.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
