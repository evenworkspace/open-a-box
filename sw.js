// Opens from the saved copy at once, and refreshes that copy when there is internet.
const C='open-a-box'
self.oninstall=e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add('./')))}
self.onactivate=e=>e.waitUntil(clients.claim())
self.onfetch=e=>{
  if(e.request.mode!=='navigate'||!e.request.url.startsWith(self.registration.scope))return
  const fresh=caches.open(C).then(c=>fetch('./',{cache:'no-cache'}).then(r=>r.ok?c.put('./',r.clone()).then(()=>r):r))
  e.waitUntil(fresh.catch(()=>{}))
  e.respondWith(caches.open(C).then(c=>c.match('./')).then(r=>r||fresh))
}
