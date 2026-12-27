const CACHE='cyberquest-shell-v2.8.0-beta';
const BASE=new URL('./',self.location.href);
const ASSETS=['./','./index.html','./styles.css','./app.js','./i18n.js','./v23.js','./curriculum.js','./progress.js','./labs.js','./v26-threat-hunting.js','./v27-career.js','./v28-core.js','./v28.js','./v14.js','./v15.js','./v16.js','./v17.js','./v18.js','./v19.js','./v21-loader.js','./v21.js','./v22.js','./novidades.html','./status.html','./assets/mascot-guide.svg','./manifest.webmanifest','./assets/icon.svg','./assets/icon-192.png','./assets/icon-512.png'].map(path=>new URL(path,BASE).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
    if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
    return response;
  }).catch(()=>event.request.mode==='navigate'?caches.match(new URL('./index.html',BASE)):Response.error())));
});
