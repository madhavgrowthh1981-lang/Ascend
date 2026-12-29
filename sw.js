const C='ascend-20261229d',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ascend-')&&n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||(u.origin!=location.origin&&!u.hostname.startsWith('fonts.g')))return;
e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:u.origin==location.origin});if(hit)return hit;const r=await fetch(e.request);if(r.ok||r.type=='opaque')c.put(e.request,r.clone());return r}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():clients.openWindow('./')))});
