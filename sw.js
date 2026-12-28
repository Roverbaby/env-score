// 先用平板裡存好的檔案，沒網路或網路很慢都能馬上打開；檔案有更新時版本號會變，下次打開就換新
const C='env-51d79b7e07',F=['./',...["index.html", "config.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"]];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('env-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),n=u.pathname.slice(new URL('./',location).pathname.length);
  if(e.request.method==='GET'&&u.origin===location.origin&&(n===''||F.includes(n)))e.respondWith(caches.open(C).then(c=>c.match(n||'./')).then(r=>r||fetch(e.request)))});
