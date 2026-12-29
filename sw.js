// Guarda la pagina y el juego para abrirlos sin internet. Con conexion manda siempre la version de la red; la copia es de una sola version completa.
const V='b22e942db3', C='dise-3d-'+V, F=['./','juego.html','pagina.js?v='+V,'juego.js?v='+V,'modelo.bin.gz?v='+V,'deporte.bin.gz?v='+V,'urbano.bin.gz?v='+V,'vestido.bin.gz?v='+V,'manifest.webmanifest','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{
  // la pagina debe ser de esta misma version (GitHub puede tardar en repartirla); si no, falla y el navegador lo reintenta otro dia
  for(const u of ['./','juego.html']){const r=await fetch(u,{cache:'reload'}); if(!r.ok||!(await r.clone().text()).includes('?v='+V))throw Error('version'); await c.put(u,r)}
  await c.addAll(F.slice(2))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('dise-3d-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request, u=new URL(q.url); if(q.method!=='GET'||u.origin!==location.origin)return;
  if(q.mode==='navigate'){const guardada=()=>caches.open(C).then(c=>c.match(u.pathname.endsWith('juego.html')?'juego.html':'./'));
    e.respondWith((async()=>{const red=fetch(q), lenta=new Promise(ok=>setTimeout(ok,4000)); red.catch(()=>{});
      try{const r=await Promise.race([red,lenta]); if(r)return r}catch{} return await guardada()||red})()); return}
  if(u.searchParams.has('t'))return;   // pregunta por la version nueva: siempre a la red
  e.respondWith(caches.open(C).then(c=>c.match(q)).then(r=>r||fetch(q)))});
