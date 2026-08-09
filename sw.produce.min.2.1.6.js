/* Service Worker disabled for GitHub Pages compatibility */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', () => self.clients.claim());
