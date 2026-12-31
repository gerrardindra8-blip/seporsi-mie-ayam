// Simpan game di perangkat supaya bisa dibuka lagi tanpa internet.
const V='seporsi-68666abc42',F=['./',"alat.js","app-180.png","app-192.png","app-512.png","gerobak.js","ikon-hp.png","ikon-keranjang.png","index.html","kendara.js","kendaraan.js","kepala.js","kota.js","main.js","manifest.webmanifest","muat.webp","musik-ondel.js","musik-pengamen.js","orang.js","panggung.js","pasar.js","stasiun.js","suara-npc.js","tangan.js","three.min.js","warga.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
