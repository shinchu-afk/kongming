/* 沒有網路也打得開：先向網路拿最新的，拿不到（或等太久）才用上次存的。
 * 只存這個網站自己的檔案；Google 登入、雲端硬碟、試算表的連線完全不碰，也不存任何記錄。 */
const C='catcare-v1',CORE=['./','config.js','icon.png','icon-512.png','manifest.webmanifest','guide.html','privacy.html','terms.html'],SCOPE=new URL('./',self.location.href).href;
const keyOf=u=>{const x=new URL(u);return x.origin+x.pathname.replace(/index\.html$/,'')};
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(async p=>{try{const u=new URL(p,SCOPE).href,r=await fetch(u,{cache:'reload'});if(r.ok)await c.put(keyOf(u),r)}catch(_){}}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k.startsWith('catcare-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(SCOPE))return;const u=new URL(q.url);if(u.searchParams.has('_'))return;e.respondWith(get(q,e))});
async function get(q,e){const k=keyOf(q.url),c=await caches.open(C),old=await c.match(k);
  const net=fetch(q.mode==='navigate'?new Request(q.url,{cache:'no-cache',credentials:'same-origin'}):q).then(async r=>{if(r.ok&&r.type==='basic'&&!r.redirected)await c.put(k,r.clone()).catch(()=>{});return r});
  if(!old)return net;
  e.waitUntil(net.catch(()=>{}));
  return Promise.race([net.then(r=>r.status>=500?old:r).catch(()=>old),new Promise(s=>setTimeout(()=>s(old),4000))])}
