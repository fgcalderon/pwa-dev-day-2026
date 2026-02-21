/**
 * config-prod.js - Configuración de Producción
 * 
 * Configuración específica para devday.demo.gt
 * Incluye optimizaciones y mejoras de seguridad
 */

// ============================================================================
// CONFIGURACIÓN DE PRODUCCIÓN
// ============================================================================

const PROD_CONFIG = {
    // API
    apiBaseUrl: 'https://devday.demo.gt/wp-json/api/v1',
    
    // Service Worker
    swPath: '/pwa/service-worker.js',
    swScope: '/pwa/',
    
    // Caché
    cacheVersion: 'v1',
    maxCacheAge: 7 * 24 * 60 * 60 * 1000, // 7 días
    
    // Sincronización
    syncRetries: 3,
    syncRetryDelay: 5000,
    
    // Notificaciones
    notificationsEnabled: true,
    
    // Logging
    debugMode: false,
    logLevel: 'info', // 'debug', 'info', 'warn', 'error'
    
    // Performance
    enableAnalytics: true,
    enableMetrics: true,
    
    // Seguridad
    enableCSP: true,
    enableSRI: true,
    
    // PWA
    installPromptDelay: 3000, // 3 segundos
    enableAutoUpdate: true,
    updateCheckInterval: 60 * 60 * 1000, // 1 hora
};

// ============================================================================
// FUNCIONES DE CONFIGURACIÓN
// ============================================================================

/**
 * Obtiene la configuración según el entorno
 */
function getProductionConfig() {
    return PROD_CONFIG;
}

/**
 * Valida la configuración
 */
function validateProductionConfig() {
    const required = ['apiBaseUrl', 'swPath', 'swScope'];
    const missing = required.filter(key => !PROD_CONFIG[key]);
    
    if (missing.length > 0) {
        console.error('[CONFIG-PROD] Configuración incompleta:', missing);
        return false;
    }
    
    console.log('[CONFIG-PROD] Configuración validada correctamente');
    return true;
}

/**
 * Obtiene una configuración específica
 */
function getProdConfigValue(key, defaultValue = null) {
    return PROD_CONFIG[key] ?? defaultValue;
}

/**
 * Actualiza una configuración
 */
function setProdConfigValue(key, value) {
    PROD_CONFIG[key] = value;
    console.log(`[CONFIG-PROD] ${key} = ${value}`);
}

// ============================================================================
// INICIALIZACIÓN
// ============================================================================

console.log('[CONFIG-PROD] Configuración de producción cargada');
validateProductionConfig();
