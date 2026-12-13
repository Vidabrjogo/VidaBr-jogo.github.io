const V='vidabr-v1';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const HOSTS=['www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);const own=u.origin===location.origin;
 if(!own&&!HOSTS.includes(u.hostname))return;
 if(r.mode==='navigate'){
  e.respondWith(fetch(r).then(x=>{const k=x.clone();caches.open(V).then(c=>c.put('index.html',k));return x}).catch(()=>caches.match('index.html')));
  return;
 }
 e.respondWith(caches.match(r).then(m=>{
  const net=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque')){const k=x.clone();caches.open(V).then(c=>c.put(r,k))}return x}).catch(()=>m);
  return m||net;
 }));
});
