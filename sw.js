// 서비스 워커: 오프라인 실행 + 업데이트. VERSION은 빌드 때 바뀐다.
const VERSION="2026.12.06-1358";
const CORE=["./","./index.html","./manifest.webmanifest","./questions.json","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./apple-touch-icon.png"];
const CACHE="alchemy-"+VERSION, RUNTIME="alchemy-runtime";
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})))))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==RUNTIME).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("message",e=>{if(e.data==="skipWaiting")self.skipWaiting()});
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;
  const url=new URL(req.url);
  // 페이지와 문제은행: 인터넷이 되면 새로 받고, 안 되면 저장본
  if(url.origin===location.origin&&(req.mode==="navigate"||url.pathname.endsWith("/questions.json"))){
    e.respondWith(fetch(req,{cache:"no-store"}).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(req.mode==="navigate"?"./index.html":req,cp))}return r})
      .catch(()=>caches.match(req.mode==="navigate"?"./index.html":req,{ignoreSearch:true}).then(r=>r||caches.match("./"))));
    return}
  // 글꼴과 아이콘: 저장본 먼저
  if(url.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{if(r.ok||r.type==="opaque"){const cp=r.clone();caches.open(RUNTIME).then(c=>c.put(req,cp))}return r})));
  }
});
