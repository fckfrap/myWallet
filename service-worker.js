const CACHE_NAME="mywallet-v1-beta-14";
const ASSETS=["./","./index.html","./style.css?v=1.0.0-beta.14","./script.js?v=1.0.0-beta.14","./manifest.json","./logo.svg","./icon.svg","./icon.svg?v=6","./logo-christmas.svg"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS.map(p=>new Request(new URL(p,self.registration.scope),{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("mywallet-")&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==self.location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;if(r.mode==="navigate"){e.respondWith(fetch(r,{cache:"no-store"}).then(res=>{if(!res.ok)throw Error("network");return res}).catch(()=>caches.open(CACHE_NAME).then(c=>c.match("./index.html"))));return}if(ASSETS.some(p=>new URL(p,self.registration.scope).href===u.href))e.respondWith(caches.open(CACHE_NAME).then(c=>c.match(r)).then(res=>res||fetch(r)))});

self.addEventListener("message",e=>{if(e.data?.type==="SKIP_WAITING")e.waitUntil(self.skipWaiting())});
