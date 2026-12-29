// 先用平板裡存好的檔案，沒網路或網路很慢都能馬上打開；檔案有更新時版本號會變，頁面會自動換新
const C='env2-bca1c50e26',F=['./',...["index.html", "config.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"]];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// env- 開頭是 12/28 以前的版本，頁面不會自己換新，所以由這裡直接重新載入
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(async k=>{
  await Promise.all(k.filter(x=>/^env2?-/.test(x)&&x!==C).map(x=>caches.delete(x)));await self.clients.claim();
  if(k.some(x=>x.startsWith('env-')))for(const c of await self.clients.matchAll({type:'window'}))if(!c.url.includes('admin.html'))c.navigate(c.url).catch(()=>{});
})));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),n=u.pathname.slice(new URL('./',location).pathname.length);
  if(e.request.method==='GET'&&u.origin===location.origin&&(n===''||F.includes(n)))e.respondWith(caches.open(C).then(c=>c.match(n||'./')).then(r=>r||fetch(e.request)))});
