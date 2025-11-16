const CACHE_NAME = 'zaphire-cache-v1';
const URLS_TO_CACHE = [
  '/',
  '/index.html',
  '/index.js',
  '/App.js',
  '/constants.js',
  '/components/Header.js',
  '/components/Footer.js',
  '/components/FormPanel.js',
  '/components/HeroPanel.js',
  '/components/IntroOverlay.js',
  '/components/ServicePreview.js',
  '/components/ServicesModal.js',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/images/cuidado-mascotas.jpg',
  '/images/empaquetado-mudanzas.jpg',
  '/images/eventos-privados.jpg',
  '/images/organizacion-closets.jpg',
  '/images/organizacion-viajes.jpg',
  '/images/servicios-especiales-para-tu-hogar.jpg',
  '/images/servicios-ninera.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(URLS_TO_CACHE);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response; // Serve from cache
        }
        return fetch(event.request); // Fetch from network
      })
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
