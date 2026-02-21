/**
 * Service Worker para PWA Menu Digital
 * 
 * El Service Worker es un script que se ejecuta en segundo plano,
 * independientemente de la página web. Es fundamental para las PWA.
 * 
 * Funcionalidades:
 * 1. Cacheo de recursos (App Shell)
 * 2. Acceso offline
 * 3. Notificaciones push
 * 4. Sincronización en segundo plano
 */

// Nombres de los cachés
const CACHE_NAME = 'pwa-menu-v1';
const API_CACHE_NAME = 'api-cache-v1';
const IMAGE_CACHE_NAME = 'image-cache-v1';

// Recursos que se cachean en la instalación
// Usar rutas relativas que funcionan en ambos entornos (local y producción)
const STATIC_ASSETS = [
    './',
    './index.html',
    './css/style.css',
    './js/app.js',
    './js/api.js',
    './js/config.js',
    './js/sw-register.js',
    './js/notifications.js',
    './manifest.json',
];

// ============================================================================
// 1. EVENTO: INSTALL
// Se ejecuta cuando el Service Worker se instala por primera vez
// ============================================================================

self.addEventListener('install', (event) => {
    console.log('[SW] Instalando Service Worker...');

    event.waitUntil(
        Promise.all([
            // Cachear recursos estáticos
            caches.open(CACHE_NAME).then((cache) => {
                console.log('[SW] Cacheando recursos estáticos');
                return cache.addAll(STATIC_ASSETS).catch((error) => {
                    console.warn('[SW] Error al cachear algunos recursos:', error);
                    // Continuar incluso si hay errores
                    return Promise.resolve();
                });
            }),
            // Crear caché de API
            caches.open(API_CACHE_NAME).then((cache) => {
                console.log('[SW] Caché de API creado');
            }),
            // Crear caché de imágenes
            caches.open(IMAGE_CACHE_NAME).then((cache) => {
                console.log('[SW] Caché de imágenes creado');
            }),
        ])
    );

    // Activar el Service Worker inmediatamente
    self.skipWaiting();
});

// ============================================================================
// 2. EVENTO: ACTIVATE
// Se ejecuta cuando el Service Worker se activa
// Limpia cachés antiguos
// ============================================================================

self.addEventListener('activate', (event) => {
    console.log('[SW] Activando Service Worker...');

    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    // Eliminar cachés antiguos
                    if (cacheName !== CACHE_NAME && 
                        cacheName !== API_CACHE_NAME && 
                        cacheName !== IMAGE_CACHE_NAME) {
                        console.log('[SW] Eliminando caché antiguo:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );

    // Tomar control de todas las pestañas
    self.clients.claim();
});

// ============================================================================
// 3. EVENTO: FETCH
// Se ejecuta cuando la página hace una solicitud de red
// Aquí implementamos las estrategias de caché
// ============================================================================

self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);

    // Ignorar solicitudes no-GET
    if (request.method !== 'GET') {
        return;
    }

    // Ignorar solicitudes a dominios externos
    // Permitir: localhost, unsplash, placeholder, devday.demo.gt, devday.ddev.site
    if (url.origin !== location.origin && 
        !url.hostname.includes('unsplash') &&
        !url.hostname.includes('via.placeholder.com') &&
        !url.hostname.includes('devday.demo.gt') &&
        !url.hostname.includes('devday.ddev.site')) {
        return;
    }

    // Estrategia 1: Cache First (para assets estáticos)
    if (
        request.destination === 'style' ||
        request.destination === 'script' ||
        request.destination === 'font' ||
        url.pathname.startsWith('/public/icons')
    ) {
        event.respondWith(cacheFirst(request, CACHE_NAME));
        return;
    }

    // Estrategia 2: Stale-While-Revalidate (para datos de la API)
    if (url.pathname.includes('/wp-json/') || url.pathname.startsWith('/api')) {
        event.respondWith(staleWhileRevalidate(request, API_CACHE_NAME));
        return;
    }

    // Estrategia 3: Cache First para imágenes
    if (request.destination === 'image') {
        event.respondWith(cacheFirst(request, IMAGE_CACHE_NAME));
        return;
    }

    // Estrategia 4: Network First (para el HTML principal)
    if (request.destination === 'document') {
        event.respondWith(networkFirst(request, CACHE_NAME));
        return;
    }

    // Por defecto, usar Network First
    event.respondWith(networkFirst(request, CACHE_NAME));
});

// ============================================================================
// ESTRATEGIAS DE CACHÉ
// ============================================================================

/**
 * Estrategia: Cache First
 * Busca primero en caché, si no está, busca en la red
 */
async function cacheFirst(request, cacheName) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);

    if (cached) {
        console.log('[SW] Cache Hit:', request.url);
        return cached;
    }

    try {
        console.log('[SW] Network Request:', request.url);
        const response = await fetch(request);

        if (response.ok) {
            cache.put(request, response.clone());
        }

        return response;
    } catch (error) {
        console.error('[SW] Fetch Error:', error);
        return new Response('Offline - Recurso no disponible', {
            status: 503,
            statusText: 'Service Unavailable',
        });
    }
}

/**
 * Estrategia: Stale-While-Revalidate
 * Devuelve el caché inmediatamente pero actualiza en segundo plano
 */
async function staleWhileRevalidate(request, cacheName) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);

    if (cached) {
        console.log('[SW] Stale Cache:', request.url);

        // Actualizar en segundo plano
        fetch(request).then((response) => {
            if (response.ok) {
                cache.put(request, response.clone());
                console.log('[SW] Cache Updated:', request.url);
            }
        }).catch((error) => {
            console.error('[SW] Background fetch error:', error);
        });

        return cached;
    }

    try {
        console.log('[SW] Network Request:', request.url);
        const response = await fetch(request);

        if (response.ok) {
            cache.put(request, response.clone());
            console.log('[SW] First Cache:', request.url);
        }

        return response;
    } catch (error) {
        console.error('[SW] Fetch Error:', error);
        return new Response('Offline - Datos no disponibles', {
            status: 503,
            statusText: 'Service Unavailable',
        });
    }
}

/**
 * Estrategia: Network First
 * Intenta la red primero, si falla usa el caché
 */
async function networkFirst(request, cacheName) {
    try {
        console.log('[SW] Network Request:', request.url);
        const response = await fetch(request);

        if (response.ok) {
            const cache = await caches.open(cacheName);
            cache.put(request, response.clone());
        }

        return response;
    } catch (error) {
        console.error('[SW] Network Error:', error);

        const cache = await caches.open(cacheName);
        const cached = await cache.match(request);

        if (cached) {
            console.log('[SW] Fallback to Cache:', request.url);
            return cached;
        }

        return new Response('Offline - Recurso no disponible', {
            status: 503,
            statusText: 'Service Unavailable',
        });
    }
}

// ============================================================================
// 4. EVENTO: PUSH
// Se ejecuta cuando se recibe una notificación push
// ============================================================================

self.addEventListener('push', (event) => {
    console.log('[SW] Push recibido');

    let notificationData = {
        title: 'Nueva notificación',
        body: 'Tienes una nueva notificación del menú',
        icon: '/public/icons/icon-192.svg',
        badge: '/public/icons/icon-192.svg',
        tag: 'notification',
    };

    if (event.data) {
        try {
            notificationData = event.data.json();
        } catch (error) {
            notificationData.body = event.data.text();
        }
    }

    event.waitUntil(
        self.registration.showNotification(notificationData.title, {
            body: notificationData.body,
            icon: notificationData.icon,
            badge: notificationData.badge,
            tag: notificationData.tag,
            data: notificationData.data || {},
        })
    );
});

// ============================================================================
// 5. EVENTO: NOTIFICATIONCLICK
// Se ejecuta cuando el usuario hace clic en una notificación
// ============================================================================

self.addEventListener('notificationclick', (event) => {
    console.log('[SW] Notificación clickeada');

    event.notification.close();

    const urlToOpen = event.notification.data?.url || '/';

    event.waitUntil(
        clients.matchAll({ type: 'window' }).then((clientList) => {
            for (const client of clientList) {
                if (client.url === urlToOpen && 'focus' in client) {
                    return client.focus();
                }
            }

            if (clients.openWindow) {
                return clients.openWindow(urlToOpen);
            }
        })
    );
});

// ============================================================================
// 6. EVENTO: SYNC
// Se ejecuta cuando se recupera la conexión a internet
// ============================================================================

self.addEventListener('sync', (event) => {
    console.log('[SW] Sincronización en segundo plano:', event.tag);

    if (event.tag === 'sync-menu') {
        event.waitUntil(syncMenuData());
    }
});

/**
 * Sincronizar datos del menú con el servidor
 */
async function syncMenuData() {
    try {
        console.log('[SW] Sincronizando datos del menú...');

        // Aquí iría la lógica para sincronizar con el servidor
        // Por ejemplo:
        // const response = await fetch('/api/menu/sync');
        // const data = await response.json();
        // Guardar en IndexedDB

        // Notificar a los clientes
        const clients = await self.clients.matchAll();
        clients.forEach((client) => {
            client.postMessage({
                type: 'SYNC_COMPLETE',
                tag: 'sync-menu',
            });
        });

        console.log('[SW] Sincronización completada');
    } catch (error) {
        console.error('[SW] Error sincronizando:', error);
        throw error;
    }
}

// ============================================================================
// MENSAJES DESDE EL CLIENTE
// ============================================================================

self.addEventListener('message', (event) => {
    console.log('[SW] Mensaje recibido:', event.data);

    if (event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});
