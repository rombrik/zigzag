const C="zigzag-2",F=["./","qrcode.js","manifest.webmanifest","icon-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("zigzag-")&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url),mine=u.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(e.request.method!=="GET"||!mine&&!font)return;const put=r=>{if(r.ok||r.type==="opaque"){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r};
 // La page : réseau d'abord (3 s), sinon la copie. Le reste : la copie d'abord.
 if(e.request.mode==="navigate")e.respondWith(Promise.race([fetch(e.request.url,{cache:"no-cache"}).then(put),new Promise((_,n)=>setTimeout(n,3000))]).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("./"))));
 else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(put)))});
