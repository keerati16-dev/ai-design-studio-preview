const CACHE='preview-ads-v141-1';
const FILES=['./index.html','./app.js','./i18n.js','./manifest.webmanifest','./references.js','./references.json','./preview-icon.svg'];
const SHELL=new Set(FILES.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('preview-ads-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||!r.url.startsWith(self.registration.scope)||r.headers.has('Authorization'))return;
  if(r.mode!=='navigate'&&!SHELL.has(r.url))return;
  e.respondWith(fetch(r).catch(()=>caches.open(CACHE).then(async c=>(await c.match(r))||(r.mode==='navigate'?await c.match(new URL('./index.html',self.registration.scope).href):null)||Response.error())));
});
