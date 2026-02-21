/**
 * sw-register.js - Registro del Service Worker
 * 
 * Este archivo se encarga de:
 * - Detectar si el navegador soporta Service Workers
 * - Registrar el Service Worker
 * - Manejar actualizaciones del Service Worker
 * - Mostrar mensajes en la consola
 * 
 * Un Service Worker es un script que se ejecuta en segundo plano,
 * independientemente de la página web. Es fundamental para las PWA.
 */

// ============================================================================
// REGISTRO DEL SERVICE WORKER
// ============================================================================

/**
 * Registra el Service Worker
 * 
 * El Service Worker es un script que se ejecuta en segundo plano
 * y permite funcionalidades como:
 * - Cacheo de recursos
 * - Acceso offline
 * - Notificaciones push
 * - Sincronización en segundo plano
 */
async function registerServiceWorker() {
    // Verificar si el navegador soporta Service Workers
    if (!('serviceWorker' in navigator)) {
        console.warn('[SW] Service Workers no soportados en este navegador');
        return;
    }
    
    try {
        console.log('[SW] Registrando Service Worker...');
        
        // Registrar el Service Worker
        const swUrl = typeof CONFIG !== 'undefined' ? CONFIG.serviceWorkerUrl : './service-worker.js';
        const swScope = typeof CONFIG !== 'undefined' ? CONFIG.serviceWorkerScope : './';
        
        const registration = await navigator.serviceWorker.register(swUrl, {
            scope: swScope
        });
        
        console.log('[SW] Service Worker registrado correctamente:', registration);
        
        // Escuchar actualizaciones del Service Worker
        registration.addEventListener('updatefound', () => {
            console.log('[SW] Nueva versión del Service Worker encontrada');
            
            const newWorker = registration.installing;
            
            newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                    // Nueva versión disponible
                    console.log('[SW] Nueva versión disponible. Actualizar la página para obtener los cambios.');
                    
                    // Mostrar notificación al usuario (opcional)
                    if ('Notification' in window && Notification.permission === 'granted') {
                        new Notification('Actualización disponible', {
                            body: 'Recarga la página para obtener la última versión',
                            icon: './icons/icon-192.svg'
                        });
                    }
                }
            });
        });
        
    } catch (error) {
        console.error('[SW] Error registrando Service Worker:', error);
    }
}

// ============================================================================
// MANEJO DE MENSAJES DEL SERVICE WORKER
// ============================================================================

/**
 * Escucha mensajes enviados desde el Service Worker
 * 
 * El Service Worker puede enviar mensajes a la aplicación
 * para notificar sobre eventos como:
 * - Sincronización completada
 * - Caché actualizado
 * - Notificación recibida
 */
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('message', (event) => {
        console.log('[SW] Mensaje recibido del Service Worker:', event.data);
        
        // Manejar diferentes tipos de mensajes
        if (event.data.type === 'SYNC_COMPLETE') {
            console.log('[SW] Sincronización completada:', event.data.tag);
            
            // Aquí puedes actualizar la UI si es necesario
            // Por ejemplo, mostrar un toast o actualizar datos
        }
        
        if (event.data.type === 'CACHE_UPDATED') {
            console.log('[SW] Caché actualizado:', event.data.url);
        }
    });
}

// ============================================================================
// FUNCIONES AUXILIARES
// ============================================================================

/**
 * Obtiene el Service Worker registrado
 * 
 * @returns {Promise<ServiceWorkerRegistration|null>} - Registro del SW o null
 */
async function getServiceWorkerRegistration() {
    if (!('serviceWorker' in navigator)) {
        return null;
    }
    
    try {
        const registrations = await navigator.serviceWorker.getRegistrations();
        return registrations.length > 0 ? registrations[0] : null;
    } catch (error) {
        console.error('[SW] Error obteniendo registro:', error);
        return null;
    }
}

/**
 * Desregistra el Service Worker
 * 
 * Útil para desarrollo o si necesitas limpiar
 * 
 * @returns {Promise<boolean>} - true si se desregistró, false si no
 */
async function unregisterServiceWorker() {
    if (!('serviceWorker' in navigator)) {
        return false;
    }
    
    try {
        const registration = await getServiceWorkerRegistration();
        if (registration) {
            const success = await registration.unregister();
            console.log('[SW] Service Worker desregistrado:', success);
            return success;
        }
    } catch (error) {
        console.error('[SW] Error desregistrando Service Worker:', error);
    }
    
    return false;
}

/**
 * Solicita una sincronización en segundo plano
 * 
 * La sincronización en segundo plano permite que la aplicación
 * sincronice datos cuando se recupera la conexión a internet.
 * 
 * @param {string} tag - Etiqueta para identificar la sincronización
 * @returns {Promise<void>}
 */
async function requestBackgroundSync(tag = 'sync-menu') {
    if (!('serviceWorker' in navigator) || !('SyncManager' in window)) {
        console.warn('[SW] Background Sync no soportado en este navegador');
        return;
    }
    
    try {
        const registration = await getServiceWorkerRegistration();
        if (registration && registration.sync) {
            await registration.sync.register(tag);
            console.log('[SW] Sincronización en segundo plano solicitada:', tag);
        }
    } catch (error) {
        console.error('[SW] Error solicitando sincronización:', error);
    }
}

// ============================================================================
// INICIALIZACIÓN
// ============================================================================

/**
 * Registra el Service Worker cuando la página carga
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', registerServiceWorker);
} else {
    registerServiceWorker();
}

// ============================================================================
// FUNCIONES PARA DESARROLLO
// ============================================================================

/**
 * Función para limpiar todo el caché (útil en desarrollo)
 * 
 * Uso en consola: clearAllCaches()
 */
async function clearAllCaches() {
    if (!('caches' in window)) {
        console.log('[SW] Cache API no disponible');
        return;
    }
    
    try {
        const cacheNames = await caches.keys();
        await Promise.all(
            cacheNames.map(cacheName => {
                console.log('[SW] Eliminando caché:', cacheName);
                return caches.delete(cacheName);
            })
        );
        console.log('[SW] Todos los cachés eliminados');
    } catch (error) {
        console.error('[SW] Error limpiando cachés:', error);
    }
}

/**
 * Función para ver el estado del Service Worker
 * 
 * Uso en consola: showServiceWorkerStatus()
 */
async function showServiceWorkerStatus() {
    if (!('serviceWorker' in navigator)) {
        console.log('[SW] Service Workers no soportados');
        return;
    }
    
    try {
        const registration = await getServiceWorkerRegistration();
        
        if (!registration) {
            console.log('[SW] No hay Service Worker registrado');
            return;
        }
        
        console.log('[SW] === Estado del Service Worker ===');
        console.log('[SW] Scope:', registration.scope);
        console.log('[SW] Active:', registration.active ? 'Sí' : 'No');
        console.log('[SW] Installing:', registration.installing ? 'Sí' : 'No');
        console.log('[SW] Waiting:', registration.waiting ? 'Sí' : 'No');
        
        if (registration.active) {
            console.log('[SW] Estado del active worker:', registration.active.state);
        }
    } catch (error) {
        console.error('[SW] Error obteniendo estado:', error);
    }
}

/**
 * Función para ver el contenido del caché
 * 
 * Uso en consola: showCacheContents()
 */
async function showCacheContents() {
    if (!('caches' in window)) {
        console.log('[SW] Cache API no disponible');
        return;
    }
    
    try {
        const cacheNames = await caches.keys();
        
        console.log('[SW] === Contenido del Caché ===');
        
        for (const cacheName of cacheNames) {
            const cache = await caches.open(cacheName);
            const requests = await cache.keys();
            
            console.log(`[SW] Caché: ${cacheName} (${requests.length} items)`);
            requests.forEach(request => {
                console.log(`  - ${request.url}`);
            });
        }
    } catch (error) {
        console.error('[SW] Error leyendo caché:', error);
    }
}

// ============================================================================
// EXPORTAR FUNCIONES
// ============================================================================

// Las funciones están disponibles globalmente en el navegador
// Puedes usarlas en la consola del navegador para debugging
