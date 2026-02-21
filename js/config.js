/**
 * config.js - Configuración del Entorno
 * 
 * Este archivo detecta automáticamente si estamos en:
 * - LOCAL: localhost, 127.0.0.1, 192.168.x.x, etc.
 * - PRODUCCIÓN: devday.demo.gt, etc.
 * 
 * Y ajusta las rutas y configuración automáticamente.
 */

// ============================================================================
// DETECCIÓN DE ENTORNO
// ============================================================================

/**
 * Detecta si estamos en entorno local
 * @returns {boolean} true si es local, false si es producción
 */
function isLocalEnvironment() {
    const hostname = window.location.hostname;
    
    // Localhost
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
        return true;
    }
    
    // IP local (192.168.x.x, 10.x.x.x, etc.)
    if (hostname.startsWith('192.168.') || 
        hostname.startsWith('10.') || 
        hostname.startsWith('172.')) {
        return true;
    }
    
    // Otros dominios locales
    if (hostname.includes('.local') || 
        hostname.includes('.test') || 
        hostname.includes('.dev') ||
        hostname.includes('ddev.site')) {
        return true;
    }
    
    return false;
}

/**
 * Obtiene la ruta base según el entorno
 * @returns {string} Ruta base (ej: "/" o "/pwa/")
 */
function getBasePath() {
    if (isLocalEnvironment()) {
        // En local, la PWA está en la raíz
        return '/';
    } else {
        // En producción, está en /pwa/
        return '/pwa/';
    }
}

/**
 * Obtiene la URL de la API según el entorno
 * @returns {string} URL base de la API
 */
function getApiBaseUrl() {
    const hostname = window.location.hostname;
    const protocol = window.location.protocol;
    
    // ⚠️ IMPORTANTE: Cambiar esta URL si tu API está en otro servidor
    const REMOTE_API_URL = 'https://devday.demo.gt/wp-json/api/v1';
    const LOCAL_API_URL = `${protocol}//localhost:8000/wp-json/api/v1`;
    
    if (isLocalEnvironment()) {
        // En local, usar la API remota (devday.demo.gt)
        // Comentar la siguiente línea si tu API está en localhost:8000
        return REMOTE_API_URL;
        
        // Descomentar la siguiente línea si tu API está en localhost:8000
        // return LOCAL_API_URL;
    } else {
        // En producción, usar el dominio actual
        return `${protocol}//${hostname}/wp-json/api/v1`;
    }
}

/**
 * Obtiene la URL del Service Worker según el entorno
 * @returns {string} URL del Service Worker
 */
function getServiceWorkerUrl() {
    const basePath = getBasePath();
    return `${basePath}service-worker.js`;
}

/**
 * Obtiene el scope del Service Worker según el entorno
 * @returns {string} Scope del Service Worker
 */
function getServiceWorkerScope() {
    return getBasePath();
}

// ============================================================================
// CONFIGURACIÓN GLOBAL
// ============================================================================

/**
 * Objeto de configuración global
 * Se usa en toda la aplicación para acceder a rutas y URLs
 */
const CONFIG = {
    // Entorno
    isLocal: isLocalEnvironment(),
    isDevelopment: isLocalEnvironment(),
    isProduction: !isLocalEnvironment(),
    
    // Rutas
    basePath: getBasePath(),
    apiBaseUrl: getApiBaseUrl(),
    serviceWorkerUrl: getServiceWorkerUrl(),
    serviceWorkerScope: getServiceWorkerScope(),
    
    // Información del entorno
    hostname: window.location.hostname,
    protocol: window.location.protocol,
    port: window.location.port,
    
    // Timeouts
    fetchTimeout: 5000,
    
    // Nombres de cachés
    cacheName: 'pwa-menu-v1',
    apiCacheName: 'api-cache-v1',
    imageCacheName: 'image-cache-v1',
};

// ============================================================================
// LOGGING
// ============================================================================

console.log('[CONFIG] Entorno detectado:');
console.log(`[CONFIG] - Hostname: ${CONFIG.hostname}`);
console.log(`[CONFIG] - Es Local: ${CONFIG.isLocal}`);
console.log(`[CONFIG] - Base Path: ${CONFIG.basePath}`);
console.log(`[CONFIG] - API URL: ${CONFIG.apiBaseUrl}`);
console.log(`[CONFIG] - Service Worker: ${CONFIG.serviceWorkerUrl}`);
console.log(`[CONFIG] - Service Worker Scope: ${CONFIG.serviceWorkerScope}`);

// ============================================================================
// EXPORTAR CONFIGURACIÓN
// ============================================================================

// CONFIG está disponible globalmente en toda la aplicación
// Úsalo así:
// - CONFIG.basePath
// - CONFIG.apiBaseUrl
// - CONFIG.serviceWorkerUrl
// - CONFIG.isLocal
