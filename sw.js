const C="play-2026.12.10-2";
const FILES=["./", "index.html", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png", "ira/", "ira/index.html", "games/ira.js", "ira/icon-180.png", "rv/", "rv/index.html", "games/rv.js", "rv/icon-180.png", "kesi/", "kesi/index.html", "games/kesi.js", "kesi/icon-180.png", "one/", "one/index.html", "games/one.js", "one/icon-180.png", "taiko/", "taiko/index.html", "games/taiko.js", "taiko/icon-180.png", "draw/", "draw/index.html", "games/draw.js", "draw/icon-180.png", "sky/", "sky/index.html", "games/sky.js", "sky/icon-180.png", "kart/", "kart/index.html", "games/kart.js", "kart/icon-180.png", "maze/", "maze/index.html", "games/maze.js", "maze/icon-180.png", "lib/matter.min.js", "snd/sky.mp3", "snd/kart.mp3"];
// 入れるときは必ずサーバーから取り直す（端末に残った古い版を使わない）
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:"reload"})))).catch(()=>{}));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
// いつもネット上の最新を確認し、つながらないときだけ保存版を使う
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET"||!r.url.startsWith(self.location.origin)) return;
  const key=r.url.split("#")[0].split("?")[0];
  e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{ if(res.ok){ const cp=res.clone(); caches.open(C).then(c=>c.put(key,cp)); } return res; })
    .catch(()=>caches.match(key).then(m=>m||caches.match(r,{ignoreSearch:true})).then(m=>m||(r.mode==="navigate"?caches.match(new URL("index.html",self.registration.scope).href):undefined))));
});
