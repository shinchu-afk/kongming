/* 有網路一律拿最新版；沒網路才用上次存的，讓沒訊號時也能打開記帳 */
const C='book-v2',F=['./','index.html','config.js','jsqr.min.js','icon.png','manifest.webmanifest','privacy.html','terms.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('book-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
  const sub=/\/(privacy|terms)\.html$/.test(u.pathname),key=e.request.mode==='navigate'&&!sub?'index.html':e.request;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(key,k))}return r}).catch(()=>caches.match(key)))});
