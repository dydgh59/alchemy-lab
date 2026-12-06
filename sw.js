// 서비스 워커: 오프라인 실행 + 업데이트. VERSION은 빌드 때 바뀐다.
const VERSION="2026.12.06-2229";
const CORE=["./","./index.html","./manifest.webmanifest","./questions.json","./icon2-192.png","./icon2-512.png","./icon2-maskable-512.png","./apple-touch-icon2.png","./assets/guns2/g01.webp","./assets/guns2/g02.webp","./assets/guns2/g03.webp","./assets/guns2/g04.webp","./assets/guns2/g05.webp","./assets/guns2/g06.webp","./assets/guns2/g07.webp","./assets/guns2/g08.webp","./assets/guns2/g09.webp","./assets/guns2/g10.webp","./assets/guns2/g11.webp","./assets/guns2/g12.webp","./assets/guns2/g13.webp","./assets/guns2/g14.webp","./assets/guns2/g15.webp","./assets/guns2/g16.webp","./assets/guns2/g17.webp","./assets/guns2/g18.webp","./assets/guns2/g19.webp","./assets/guns2/g20.webp","./assets/guns2/g21.webp","./assets/guns2/g22.webp","./assets/guns2/g23.webp","./assets/guns2/g24.webp","./assets/guns2/g25.webp","./assets/guns2/g26.webp","./assets/guns2/g27.webp","./assets/guns2/g28.webp","./assets/guns2/g29.webp","./assets/guns2/g30.webp","./assets/guns2/g31.webp","./assets/guns2/g32.webp","./assets/guns2/g33.webp","./assets/guns2/g34.webp","./assets/guns2/g35.webp","./assets/guns2/g36.webp","./assets/guns2/g37.webp","./assets/guns2/g38.webp","./assets/guns2/g39.webp","./assets/guns2/g40.webp","./assets/guns2/g41.webp","./assets/guns2/g42.webp","./assets/guns2/g43.webp","./assets/guns2/g44.webp","./assets/guns2/g45.webp"];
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
