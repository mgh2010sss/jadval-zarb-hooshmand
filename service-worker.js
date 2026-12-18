const CACHE_NAME='jadval-zarb-offline-v1';
const CORE_FILES=[
  './','./index.html','./manifest.webmanifest','./app-icon.png',
  './assets/fa-girl-offline-00.mp3',
  './assets/fa-girl-offline-01.mp3',
  './assets/fa-girl-offline-02.mp3',
  './assets/fa-girl-offline-03.mp3',
  './assets/fa-girl-offline-04.mp3',
  './assets/fa-girl-offline-05.mp3',
  './assets/fa-girl-offline-06.mp3',
  './assets/fa-girl-offline-07.mp3',
  './assets/fa-girl-offline-08.mp3',
  './assets/fa-girl-offline-09.mp3',
  './assets/fa-girl-offline-10.mp3',
  './assets/fa-girl-offline-11.mp3',
  './assets/fa-boy-offline-00.mp3',
  './assets/fa-boy-offline-01.mp3',
  './assets/fa-boy-offline-02.mp3',
  './assets/fa-boy-offline-03.mp3',
  './assets/fa-boy-offline-04.mp3',
  './assets/fa-boy-offline-05.mp3',
  './assets/fa-boy-offline-06.mp3',
  './assets/fa-boy-offline-07.mp3',
  './assets/fa-boy-offline-08.mp3',
  './assets/fa-boy-offline-09.mp3',
  './assets/fa-boy-offline-10.mp3',
  './assets/fa-boy-offline-11.mp3'
];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(CORE_FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  event.respondWith(caches.match(request).then(cached=>{
    if(cached)return cached;
    return fetch(request).then(response=>{
      if(response&&response.ok){
        const copy=response.clone();
        caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));
      }
      return response;
    }).catch(()=>{
      if(request.mode==='navigate')return caches.match('./index.html');
      throw new Error('Offline resource unavailable');
    });
  }));
});
