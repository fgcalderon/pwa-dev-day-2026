/**
 * sync.js - Sincronización en Segundo Plano (Background Sync)
 * 
 * Permite guardar datos offline y sincronizarlos automáticamente
 * cuando el usuario vuelve a estar online.
 * 
 * Casos de uso:
 * - Guardar pedidos offline
 * - Guardar comentarios offline
 * - Guardar preferencias offline
 */

// ============================================================================
// CONFIGURACIÓN
// ============================================================================

const SYNC_CONFIG = {
    storageKey: 'pwa-sync-queue',
    maxRetries: 3,
    retryDelay: 5000, // 5 segundos
};

// ============================================================================
// FUNCIONES PRINCIPALES
// ============================================================================

/**
 * Agrega un elemento a la cola de sincronización
 * 
 * @param {string} action - Tipo de acción (ej: 'add-to-cart', 'save-comment')
 * @param {object} data - Datos a sincronizar
 * @param {string} endpoint - Endpoint API donde enviar los datos
 * @returns {object} - Elemento agregado a la cola
 * 
 * Ejemplo:
 * addToSyncQueue('add-to-cart', {
 *   dishId: 123,
 *   quantity: 2,
 *   price: 15.99
 * }, '/wp-json/api/v1/cart/add')
 */
function addToSyncQueue(action, data, endpoint) {
    try {
        console.log('[SYNC] Agregando a cola de sincronización:', action);
        
        // Obtener cola actual
        let queue = getSyncQueue();
        
        // Crear elemento
        const item = {
            id: Date.now() + Math.random(),
            action: action,
            data: data,
            endpoint: endpoint,
            timestamp: new Date().toISOString(),
            retries: 0,
            status: 'pending'
        };
        
        // Agregar a cola
        queue.push(item);
        
        // Guardar en localStorage
        localStorage.setItem(SYNC_CONFIG.storageKey, JSON.stringify(queue));
        
        console.log('[SYNC] Elemento agregado a cola. Total en cola:', queue.length);
        
        // Mostrar toast
        if (typeof showInfoToast !== 'undefined') {
            showInfoToast('📝 Guardado', 'Se guardará cuando estés online', 3000);
        }
        
        // Intentar sincronizar si estamos online
        if (navigator.onLine) {
            console.log('[SYNC] Estamos online, intentando sincronizar...');
            syncQueue();
        }
        
        return item;
        
    } catch (error) {
        console.error('[SYNC] Error agregando a cola:', error);
        if (typeof showErrorToast !== 'undefined') {
            showErrorToast('❌ Error', 'No se pudo guardar', 3000);
        }
        throw error;
    }
}

/**
 * Obtiene la cola de sincronización actual
 * 
 * @returns {array} - Array de elementos en la cola
 */
function getSyncQueue() {
    try {
        const queue = localStorage.getItem(SYNC_CONFIG.storageKey);
        return queue ? JSON.parse(queue) : [];
    } catch (error) {
        console.error('[SYNC] Error obteniendo cola:', error);
        return [];
    }
}

/**
 * Sincroniza todos los elementos de la cola
 * 
 * @returns {Promise<object>} - Resultado de la sincronización
 */
async function syncQueue() {
    try {
        console.log('[SYNC] ========== INICIANDO SINCRONIZACIÓN ==========');
        
        const queue = getSyncQueue();
        
        if (queue.length === 0) {
            console.log('[SYNC] Cola vacía, nada que sincronizar');
            return { success: true, synced: 0, failed: 0 };
        }
        
        console.log('[SYNC] Sincronizando', queue.length, 'elementos...');
        
        let synced = 0;
        let failed = 0;
        const updatedQueue = [];
        
        for (const item of queue) {
            try {
                console.log(`[SYNC] Sincronizando: ${item.action}`);
                
                // Enviar al servidor
                const response = await fetch(item.endpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(item.data)
                });
                
                if (response.ok) {
                    console.log(`[SYNC] ✅ ${item.action} sincronizado exitosamente`);
                    synced++;
                } else {
                    console.error(`[SYNC] ❌ Error sincronizando ${item.action}:`, response.status);
                    
                    // Reintentar si no hemos excedido el límite
                    if (item.retries < SYNC_CONFIG.maxRetries) {
                        item.retries++;
                        updatedQueue.push(item);
                        console.log(`[SYNC] Reintentando (${item.retries}/${SYNC_CONFIG.maxRetries})...`);
                    } else {
                        console.error('[SYNC] Máximo de reintentos alcanzado');
                        failed++;
                    }
                }
            } catch (error) {
                console.error(`[SYNC] Error sincronizando ${item.action}:`, error);
                
                // Reintentar
                if (item.retries < SYNC_CONFIG.maxRetries) {
                    item.retries++;
                    updatedQueue.push(item);
                } else {
                    failed++;
                }
            }
        }
        
        // Guardar cola actualizada
        localStorage.setItem(SYNC_CONFIG.storageKey, JSON.stringify(updatedQueue));
        
        console.log('[SYNC] ========== SINCRONIZACIÓN COMPLETADA ==========');
        console.log(`[SYNC] Sincronizados: ${synced}, Fallidos: ${failed}`);
        
        // Mostrar toast de resultado
        if (synced > 0 && typeof showSuccessToast !== 'undefined') {
            showSuccessToast('✅ Sincronizado', `${synced} elemento(s) sincronizado(s)`, 3000);
        }
        
        if (failed > 0 && typeof showWarningToast !== 'undefined') {
            showWarningToast('⚠️ Parcial', `${failed} elemento(s) no se sincronizaron`, 4000);
        }
        
        return { success: true, synced, failed };
        
    } catch (error) {
        console.error('[SYNC] Error en sincronización:', error);
        if (typeof showErrorToast !== 'undefined') {
            showErrorToast('❌ Error', 'Error en sincronización', 3000);
        }
        throw error;
    }
}

/**
 * Limpia un elemento de la cola
 * 
 * @param {number} itemId - ID del elemento a limpiar
 */
function removeSyncItem(itemId) {
    try {
        let queue = getSyncQueue();
        queue = queue.filter(item => item.id !== itemId);
        localStorage.setItem(SYNC_CONFIG.storageKey, JSON.stringify(queue));
        console.log('[SYNC] Elemento removido de la cola');
    } catch (error) {
        console.error('[SYNC] Error removiendo elemento:', error);
    }
}

/**
 * Limpia toda la cola de sincronización
 */
function clearSyncQueue() {
    try {
        localStorage.removeItem(SYNC_CONFIG.storageKey);
        console.log('[SYNC] Cola de sincronización limpiada');
        if (typeof showInfoToast !== 'undefined') {
            showInfoToast('🗑️ Limpiado', 'Cola de sincronización limpiada', 2000);
        }
    } catch (error) {
        console.error('[SYNC] Error limpiando cola:', error);
    }
}

/**
 * Obtiene el estado de la cola
 * 
 * @returns {object} - Estado actual
 */
function getSyncStatus() {
    const queue = getSyncQueue();
    const status = {
        total: queue.length,
        pending: queue.filter(i => i.status === 'pending').length,
        retrying: queue.filter(i => i.retries > 0).length,
        online: navigator.onLine
    };
    
    console.log('[SYNC] Estado:', status);
    return status;
}

// ============================================================================
// ESCUCHADORES DE EVENTOS
// ============================================================================

/**
 * Escucha cambios de conexión
 */
window.addEventListener('online', () => {
    console.log('[SYNC] ✅ Volvimos online');
    if (typeof showSuccessToast !== 'undefined') {
        showSuccessToast('✅ Online', 'Sincronizando datos...', 2000);
    }
    syncQueue();
});

window.addEventListener('offline', () => {
    console.log('[SYNC] ❌ Estamos offline');
    if (typeof showWarningToast !== 'undefined') {
        showWarningToast('📴 Offline', 'Los cambios se guardarán localmente', 3000);
    }
});

// ============================================================================
// FUNCIONES DE PRUEBA
// ============================================================================

/**
 * Prueba agregando elementos a la cola
 * 
 * Uso en DevTools Console:
 * testSyncQueue()
 */
async function testSyncQueue() {
    try {
        console.log('[SYNC] ========== PRUEBA DE SINCRONIZACIÓN ==========');
        
        // Simular agregar items a la cola
        console.log('[SYNC] Agregando 3 elementos a la cola...');
        
        addToSyncQueue('add-to-cart', {
            dishId: 1,
            name: 'Tacos al Pastor',
            quantity: 2,
            price: 12.99
        }, '/wp-json/api/v1/cart/add');
        
        addToSyncQueue('add-to-cart', {
            dishId: 2,
            name: 'Enchiladas',
            quantity: 1,
            price: 14.99
        }, '/wp-json/api/v1/cart/add');
        
        addToSyncQueue('save-comment', {
            dishId: 1,
            comment: 'Delicioso, muy recomendado',
            rating: 5
        }, '/wp-json/api/v1/dishes/comment');
        
        // Ver estado
        console.log('[SYNC] Estado actual:');
        getSyncStatus();
        
        // Si estamos online, intentar sincronizar
        if (navigator.onLine) {
            console.log('[SYNC] Estamos online, sincronizando...');
            await syncQueue();
        } else {
            console.log('[SYNC] Estamos offline, los datos se sincronizarán cuando vuelvas online');
        }
        
    } catch (error) {
        console.error('[SYNC] Error en prueba:', error);
    }
}

/**
 * Simula ir offline y agregar datos
 * 
 * Uso en DevTools Console:
 * testOfflineSync()
 */
async function testOfflineSync() {
    try {
        console.log('[SYNC] ========== PRUEBA OFFLINE ==========');
        console.log('[SYNC] Para simular offline:');
        console.log('[SYNC] 1. Abre DevTools (F12)');
        console.log('[SYNC] 2. Ve a Network tab');
        console.log('[SYNC] 3. Marca "Offline"');
        console.log('[SYNC] 4. Ejecuta esto en consola:');
        console.log('[SYNC]    addToSyncQueue("test", {msg: "Prueba offline"}, "/api/test")');
        console.log('[SYNC] 5. Desmarca "Offline"');
        console.log('[SYNC] 6. Los datos se sincronizarán automáticamente');
        
    } catch (error) {
        console.error('[SYNC] Error:', error);
    }
}

/**
 * Muestra información de debug
 * 
 * Uso en DevTools Console:
 * debugSync()
 */
function debugSync() {
    console.log('[SYNC] ========== DEBUG INFO ==========');
    console.log('[SYNC] Estado online:', navigator.onLine);
    console.log('[SYNC] Cola actual:', getSyncQueue());
    console.log('[SYNC] Estado:', getSyncStatus());
    console.log('[SYNC] Storage key:', SYNC_CONFIG.storageKey);
}

/**
 * Muestra funciones disponibles
 * 
 * Uso en DevTools Console:
 * showSyncFunctions()
 */
function showSyncFunctions() {
    console.log(`
[SYNC] === FUNCIONES DISPONIBLES ===

📝 AGREGAR A COLA:
  • addToSyncQueue(action, data, endpoint)

🔄 SINCRONIZAR:
  • syncQueue()                       - Sincroniza todos los elementos
  • getSyncQueue()                    - Obtiene la cola actual
  • getSyncStatus()                   - Obtiene el estado

🗑️ LIMPIAR:
  • removeSyncItem(itemId)            - Elimina un elemento
  • clearSyncQueue()                  - Limpia toda la cola

🧪 PRUEBAS:
  • testSyncQueue()                   - Prueba agregando elementos
  • testOfflineSync()                 - Guía para probar offline
  • debugSync()                       - Info de debug
  • showSyncFunctions()               - Muestra esta lista

📊 EJEMPLO:
  addToSyncQueue('add-to-cart', {
    dishId: 1,
    quantity: 2,
    price: 12.99
  }, '/wp-json/api/v1/cart/add')
    `);
}

// ============================================================================
// INICIALIZACIÓN
// ============================================================================

console.log('[SYNC] Módulo de sincronización en segundo plano cargado');
console.log('[SYNC] Escribe showSyncFunctions() para ver funciones disponibles');
