/* Portail WANTZ : ce fichier sert uniquement à SUPPRIMER l'ancien service worker
   des tablettes déjà installées. Le portail n'en utilise plus : il charge toujours
   tout en ligne, dans la dernière version. (Ne touche pas à celui de FORM-17.) */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys()
      .then(function(k){ return Promise.all(k.filter(function(x){ return x.indexOf('portail-wantz-') === 0; }).map(function(x){ return caches.delete(x); })); })
      .then(function(){ return self.registration.unregister(); })
  );
});
