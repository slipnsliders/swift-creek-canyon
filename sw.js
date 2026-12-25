// Keeps the whole guide on the phone. Opens from the saved copy, then checks for a newer one.
const K='swift-creek',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','photos/000.jpg','photos/001.jpg','photos/003.jpg','photos/014.jpg','photos/026.jpg','photos/027.jpg','photos/032.jpg','photos/046.jpg','photos/048.jpg','photos/054.jpg','photos/059.jpg','photos/060.jpg','photos/063.jpg','photos/064.jpg','photos/069.jpg','photos/072.jpg','photos/074.jpg','photos/076.jpg','photos/083.jpg','photos/085.jpg','photos/100.jpg','photos/102.jpg','photos/104.jpg','photos/108.jpg','photos/111.jpg','photos/112.jpg','photos/115.jpg','photos/116.jpg','photos/119.jpg','photos/121.jpg','photos/122.jpg','photos/124.jpg','photos/126.jpg','photos/128.jpg','photos/129.jpg','photos/144.jpg','photos/151.jpg','photos/161.jpg','photos/163.jpg','photos/165.jpg','photos/166.jpg','photos/169.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(K).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 const key=e.request.mode=='navigate'?'./':e.request;
 e.respondWith(caches.open(K).then(async c=>{const hit=await c.match(key,{ignoreSearch:true});
  const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(key,r.clone());return r});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
