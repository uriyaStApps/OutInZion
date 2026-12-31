/* only for places the visitor saved: always the network first, the saved copy when there is no reception. Everything else is left alone */
const C='oiz-trip-1',CORE=['trip/','trip/trip.js','trip/trip.css','favicon.svg?v=2',...['FrankRuhlLibre-400-hebrew','FrankRuhlLibre-400-latin','Heebo-400-hebrew','Heebo-400-latin','Montserrat-400-cyrillic','PlayfairDisplay-400-cyrillic','NotoSansArabic-400-arabic'].map(f=>`fonts/${f}.woff2`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('oiz-trip-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const B=new URL('./',self.location).pathname;
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(B))return;const p=u.pathname.slice(B.length);
 if(e.request.mode==='navigate'){if(p&&p!=='index.html'&&!p.startsWith('trip/'))return;e.respondWith(fetch(e.request).then(r=>{if(p.startsWith('trip/')&&r.ok){const k=r.clone();caches.open(C).then(c=>c.put(B+'trip/',k))}return r}).catch(()=>p.startsWith('trip/')?caches.match(B+'trip/'):Response.redirect(B+'trip/')));return}
 if(/^(trip\/|fonts\/|favicon|img\/p\/)/.test(p))e.respondWith(fetch(e.request).then(r=>{if(r.ok&&/^trip\/trip\./.test(p)){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
