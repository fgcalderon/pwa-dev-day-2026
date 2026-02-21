/**
 * server-notifications.js - Enviar notificaciones desde el servidor
 * 
 * Este archivo contiene funciones para enviar notificaciones
 * desde WordPress a los clientes PWA.
 * 
 * Sin servicios adicionales, solo JavaScript puro.
 */

// ============================================================================
// FUNCIONES PRINCIPALES
// ============================================================================

/**
 * Envía una notificación desde el servidor
 * 
 * @param {string} title - Título de la notificación
 * @param {string} body - Cuerpo de la notificación
 * @param {string} icon - Emoji o icono (opcional)
 * @returns {Promise<Object>} - Respuesta del servidor
 * 
 * Ejemplo:
 * await sendNotificationFromServer(
 *   'Nuevo Plato',
 *   'Acabamos de agregar Tacos al Pastor',
 *   '🌮'
 * );
 */
async function sendNotificationFromServer(title, body, icon = '🔔') {
    try {
        console.log('[SERVER-NOTIF] Enviando notificación desde servidor...');
        console.log('[SERVER-NOTIF] Título:', title);
        console.log('[SERVER-NOTIF] Cuerpo:', body);
        
        // Verificar que CONFIG está disponible
        if (typeof CONFIG === 'undefined') {
            throw new Error('CONFIG no está disponible. Asegúrate de incluir config.js');
        }
        
        // Llamar al endpoint de WordPress
        const response = await fetch(`${CONFIG.apiBaseUrl}/notifications/send`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                title: title,
                body: body,
                icon: icon
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('[SERVER-NOTIF] Respuesta del servidor:', data);
        
        // Mostrar la notificación localmente
        if (Notification.permission === 'granted') {
            await showLocalNotification(`${icon} ${title}`, {
                body: body,
                tag: 'server-notification',
                requireInteraction: true
            });
            console.log('[SERVER-NOTIF] Notificación mostrada al usuario');
        } else {
            console.warn('[SERVER-NOTIF] Permiso de notificaciones no otorgado');
        }
        
        // Mostrar toast visual en la PWA
        if (typeof showSuccessToast !== 'undefined') {
            showSuccessToast(title, body, 4000);
            console.log('[SERVER-NOTIF] Toast mostrado en la PWA');
        }
        
        return data;
        
    } catch (error) {
        console.error('[SERVER-NOTIF] Error enviando notificación:', error);
        throw error;
    }
}

/**
 * Envía una notificación de nuevo plato
 * 
 * @param {string} dishName - Nombre del plato
 * @param {string} description - Descripción del plato
 * @returns {Promise<Object>}
 */
async function notifyNewDish(dishName, description) {
    return sendNotificationFromServer(
        `🍽️ Nuevo Plato: ${dishName}`,
        description,
        '🍽️'
    );
}

/**
 * Envía una notificación de oferta especial
 * 
 * @param {string} offerName - Nombre de la oferta
 * @param {string} discount - Descuento (ej: "20%")
 * @returns {Promise<Object>}
 */
async function notifySpecialOffer(offerName, discount) {
    return sendNotificationFromServer(
        `🍰 Oferta Especial: ${offerName}`,
        `¡${discount} de descuento!`,
        '🍰'
    );
}

/**
 * Envía una notificación personalizada
 * 
 * @param {string} title - Título
 * @param {string} body - Cuerpo
 * @param {string} icon - Emoji (opcional)
 * @returns {Promise<Object>}
 */
async function notifyCustom(title, body, icon = '📢') {
    return sendNotificationFromServer(title, body, icon);
}

// ============================================================================
// FUNCIONES DE PRUEBA
// ============================================================================

/**
 * Prueba completa de notificaciones desde servidor
 * 
 * Envía 3 notificaciones de ejemplo con retrasos
 * 
 * Uso en DevTools Console:
 * testServerNotification()
 */
async function testServerNotification() {
    try {
        console.log('[SERVER-NOTIF] ========== PRUEBA DE NOTIFICACIONES ==========');
        console.log('[SERVER-NOTIF] Enviando 3 notificaciones de ejemplo...');
        
        // Notificación 1: Inmediata
        console.log('[SERVER-NOTIF] [1/3] Enviando notificación de nuevo plato...');
        await sendNotificationFromServer(
            'Nuevo Plato',
            'Acabamos de agregar Tacos al Pastor',
            '🌮'
        );
        
        // Notificación 2: Después de 3 segundos
        await new Promise(resolve => setTimeout(resolve, 3000));
        console.log('[SERVER-NOTIF] [2/3] Enviando notificación de oferta...');
        await sendNotificationFromServer(
            'Oferta Especial',
            'Descuento 20% en postres',
            '🍰'
        );
        
        // Notificación 3: Después de 6 segundos
        await new Promise(resolve => setTimeout(resolve, 3000));
        console.log('[SERVER-NOTIF] [3/3] Enviando notificación de bienvenida...');
        await sendNotificationFromServer(
            'Bienvenida',
            'Gracias por usar nuestro menú digital',
            '🎉'
        );
        
        console.log('[SERVER-NOTIF] ========== PRUEBA COMPLETADA ==========');
        
    } catch (error) {
        console.error('[SERVER-NOTIF] Error en prueba:', error);
    }
}

/**
 * Prueba rápida: Una sola notificación
 * 
 * Uso en DevTools Console:
 * quickTestNotification()
 */
async function quickTestNotification() {
    try {
        console.log('[SERVER-NOTIF] Enviando notificación de prueba rápida...');
        
        // Mostrar toast de prueba
        if (typeof showInfoToast !== 'undefined') {
            showInfoToast('🧪 Prueba', 'Enviando notificación de prueba...', 2000);
        }
        
        await sendNotificationFromServer(
            '✅ Prueba Rápida',
            'Si ves esto, el endpoint funciona correctamente',
            '✅'
        );
        
        console.log('[SERVER-NOTIF] Notificación de prueba enviada');
        
    } catch (error) {
        console.error('[SERVER-NOTIF] Error:', error);
    }
}

/**
 * Verifica si el endpoint está disponible
 * 
 * Uso en DevTools Console:
 * checkNotificationEndpoint()
 */
async function checkNotificationEndpoint() {
    try {
        console.log('[SERVER-NOTIF] Verificando endpoint...');
        
        if (typeof CONFIG === 'undefined') {
            console.error('[SERVER-NOTIF] CONFIG no disponible');
            return false;
        }
        
        console.log('[SERVER-NOTIF] API URL:', CONFIG.apiBaseUrl);
        console.log('[SERVER-NOTIF] Endpoint:', `${CONFIG.apiBaseUrl}/notifications/send`);
        
        // Intentar una solicitud de prueba
        const response = await fetch(`${CONFIG.apiBaseUrl}/notifications/send`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                title: 'Test',
                body: 'Test',
                icon: '🧪'
            })
        });
        
        if (response.ok) {
            console.log('[SERVER-NOTIF] ✅ Endpoint disponible');
            const data = await response.json();
            console.log('[SERVER-NOTIF] Respuesta:', data);
            
            // Mostrar toast de éxito
            if (typeof showSuccessToast !== 'undefined') {
                showSuccessToast('✅ Endpoint Disponible', 'El servidor responde correctamente', 3000);
            }
            return true;
        } else {
            console.error('[SERVER-NOTIF] ❌ Endpoint retornó error:', response.status);
            
            // Mostrar toast de error
            if (typeof showErrorToast !== 'undefined') {
                showErrorToast('❌ Error', `Endpoint retornó error: ${response.status}`, 0);
            }
            return false;
        }
        
    } catch (error) {
        console.error('[SERVER-NOTIF] ❌ Error verificando endpoint:', error);
        
        // Mostrar toast de error
        if (typeof showErrorToast !== 'undefined') {
            showErrorToast('❌ Error', error.message || 'Error verificando endpoint', 0);
        }
        return false;
    }
}

/**
 * Muestra información de debug
 * 
 * Uso en DevTools Console:
 * debugNotifications()
 */
function debugNotifications() {
    console.log('[SERVER-NOTIF] ========== DEBUG INFO ==========');
    console.log('[SERVER-NOTIF] CONFIG disponible:', typeof CONFIG !== 'undefined');
    if (typeof CONFIG !== 'undefined') {
        console.log('[SERVER-NOTIF] API Base URL:', CONFIG.apiBaseUrl);
        console.log('[SERVER-NOTIF] Endpoint:', `${CONFIG.apiBaseUrl}/notifications/send`);
    }
    console.log('[SERVER-NOTIF] Notificaciones soportadas:', 'Notification' in window);
    console.log('[SERVER-NOTIF] Permiso actual:', Notification.permission);
    console.log('[SERVER-NOTIF] showLocalNotification disponible:', typeof showLocalNotification !== 'undefined');
    console.log('[SERVER-NOTIF] sendNotificationFromServer disponible:', typeof sendNotificationFromServer !== 'undefined');
    console.log('[SERVER-NOTIF] ========== FIN DEBUG ==========');
}

// ============================================================================
// FUNCIONES AUXILIARES
// ============================================================================

/**
 * Muestra un resumen de funciones disponibles
 * 
 * Uso en DevTools Console:
 * showNotificationFunctions()
 */
function showNotificationFunctions() {
    console.log(`
[SERVER-NOTIF] === FUNCIONES DISPONIBLES ===

📢 ENVIAR NOTIFICACIONES:
  • sendNotificationFromServer(title, body, icon)
  • notifyNewDish(dishName, description)
  • notifySpecialOffer(offerName, discount)
  • notifyCustom(title, body, icon)

🧪 PRUEBAS:
  • testServerNotification()        - Envía 3 notificaciones de ejemplo
  • quickTestNotification()         - Envía 1 notificación de prueba
  • checkNotificationEndpoint()     - Verifica si el endpoint funciona
  • debugNotifications()            - Muestra información de debug
  • showNotificationFunctions()     - Muestra esta lista

📝 EJEMPLOS:
  await sendNotificationFromServer('Título', 'Cuerpo', '🔔')
  await notifyNewDish('Tacos', 'Deliciosos tacos al pastor')
  await notifySpecialOffer('Postres', '20%')
  testServerNotification()
    `);
}

// ============================================================================
// INICIALIZACIÓN
// ============================================================================

console.log('[SERVER-NOTIF] Módulo de notificaciones desde servidor cargado');
console.log('[SERVER-NOTIF] Escribe showNotificationFunctions() para ver funciones disponibles');
