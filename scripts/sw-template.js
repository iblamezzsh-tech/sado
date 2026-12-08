/* Same-origin public application assets only. Never cache conversations, media input, cloud APIs, or arbitrary user URLs. */
const VERSION="__SADO_BUILD__",CACHE="sado-shell-"+VERSION;
const ROOT=new URL("/",self.location.origin).href;
const SCRIPTS=["theme","locales","i18n","preferences","core","vision","temporal","tracking","camera","recognition-gate","audio","language","workspace","motion"].map(n=>"/sado/"+n+".js");
const PUBLIC=new Set([...SCRIPTS,"/sado-icon.svg","/manifest.webmanifest"]);
const SAFE_STATIC=/^\/_next\/static\/[A-Za-z0-9_./%~+-]+$/;
const SAFE_MODEL=/^\/sado\/vendor\/hands\/[A-Za-z0-9_.-]+\.(?:js|wasm|data|binarypb|tflite)$/;
function isAsset(u){return u.origin===self.location.origin&&!u.search&&(PUBLIC.has(u.pathname)||SAFE_STATIC.test(u.pathname)||SAFE_MODEL.test(u.pathname))}
async function saveAsset(cache,url){
 const u=new URL(url,self.location.origin);if(!isAsset(u))return false;
 const hit=await cache.match(u.href);if(hit)return true;
 const res=await fetch(u.href,{credentials:"same-origin",redirect:"error"});
 const type=res.headers.get("content-type")||"";
 if(!res.ok||res.type==="opaque"||type.includes("text/html"))return false;
 await cache.put(u.href,res);return true;
}
async function storeShell(cache,res){
 if(!res.ok||res.redirected||!(res.headers.get("content-type")||"").includes("text/html"))return false;
 const html=await res.clone().text();if(!html.includes('id="intro"')||!html.includes('Sado AI'))return false;
 const assets=[...new Set([...SCRIPTS,"/sado-icon.svg",...Array.from(html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g),m=>m[1])])];
 const results=await Promise.allSettled(assets.map(u=>saveAsset(cache,u)));
 if(!results.every(x=>x.status==="fulfilled"&&x.value===true))return false;
 await cache.put(ROOT,res);return true;
}
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 const res=await fetch(ROOT,{credentials:"same-origin",cache:"reload",redirect:"error"});
 if(!await storeShell(cache,res))throw Error("Public offline shell incomplete");
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith("sado-shell-")&&k!==CACHE)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=="GET"||u.origin!==self.location.origin)return;
 if(req.mode==="navigate"&&u.pathname==="/"&&!u.search){
  event.respondWith((async()=>{try{return await fetch(req)}catch{const cache=await caches.open(CACHE);return await cache.match(ROOT)||new Response("Sado AI: internet ulanishi kerak.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}})}})());return;
 }
 if(!isAsset(u)||req.headers.has("range"))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);const hit=await cache.match(u.href);if(hit)return hit;const res=await fetch(req);if(res.ok&&!res.redirected&&res.type!=="opaque"&&!(res.headers.get("content-type")||"").includes("text/html"))await cache.put(u.href,res.clone());return res})());
});
self.addEventListener("message",event=>{
 if(event.data?.type!=="SADO_WARM_PUBLIC_ASSETS"||!Array.isArray(event.data.urls))return;
 const urls=event.data.urls.filter(u=>typeof u==="string"&&u.length<2048).slice(0,120);
 event.waitUntil((async()=>{const cache=await caches.open(CACHE);await Promise.allSettled(urls.map(u=>saveAsset(cache,u)))})());
});
