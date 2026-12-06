/* FARO · guarda la app en el celular para que abra sin internet. Cambie la versión al publicar cambios. */
var CACHE='faro-v3.0';
var ARCHIVOS=['./','index.html','jsQR.min.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ARCHIVOS);}));self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return (x.indexOf('inf-')===0||x.indexOf('faro-')===0)&&x!==CACHE;}).map(function(x){return caches.delete(x);}));}));self.clients.claim();});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return; // Google Apps Script siempre por red
  if(u.pathname.indexOf('/hotel/')>=0)return;                       // la app del hotel tiene su propio guardado
  e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(CACHE).then(function(x){x.put(e.request,c);});return r;}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||caches.match('index.html');});}));
});
