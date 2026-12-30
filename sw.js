// Network first, so a new publish shows up when online; the cache covers offline.
const CACHE="daplis-v1",FILES=["./", "index.html", "manifest.webmanifest", "icons/192.png", "icons/512.png", "icons/apple.png", "gregg/", "gregg/index.html", "gregg/icon.svg", "arabic/", "arabic/index.html", "arabic/icon.svg", "japanese/", "japanese/index.html", "japanese/icon.svg"];
addEventListener("install",e=>{skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
addEventListener("activate",e=>e.waitUntil(clients.claim()));
addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET"||new URL(r.url).origin!=location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)))}return res}).catch(async()=>await caches.match(r,{ignoreSearch:true})||Response.error()))});
