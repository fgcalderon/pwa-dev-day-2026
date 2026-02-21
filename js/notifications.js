/**
 * notifications.js - Gestión de Notificaciones Locales
 * 
 * Este archivo contiene todas las funciones para:
 * - Solicitar permiso de notificaciones
 * - Mostrar notificaciones locales
 * - Manejar clics en notificaciones
 * 
 * Las notificaciones locales funcionan sin necesidad de servidor
 * y son perfectas para el desarrollo y testing.
 */

// ============================================================================
// FUNCIONES DE NOTIFICACIONES
// ============================================================================

/**
 * Verifica si el navegador soporta notificaciones
 * 
 * @returns {boolean} - true si soporta, false si no
 */
function isNotificationSupported() {
    return 'Notification' in window && 'serviceWorker' in navigator;
}

/**
 * Solicita permiso para mostrar notificaciones
 * 
 * El navegador mostrará un diálogo pidiendo permiso al usuario.
 * El usuario puede elegir:
 * - Permitir: Se pueden enviar notificaciones
 * - Bloquear: No se pueden enviar notificaciones
 * - Ignorar: Se preguntará de nuevo más tarde
 * 
 * @returns {Promise<string>} - 'granted', 'denied' o 'default'
 */
async function requestNotificationPermission() {
    if (!isNotificationSupported()) {
        console.warn('[NOTIF] Notificaciones no soportadas en este navegador');
        return 'denied';
    }
    
    try {
        // Si ya se ha dado permiso, no preguntar de nuevo
        if (Notification.permission === 'granted') {
            console.log('[NOTIF] Permiso de notificaciones ya otorgado');
            return 'granted';
        }
        
        // Si ya se ha bloqueado, no preguntar de nuevo
        if (Notification.permission === 'denied') {
            console.log('[NOTIF] Permiso de notificaciones bloqueado por el usuario');
            return 'denied';
        }
        
        // Solicitar permiso
        console.log('[NOTIF] Solicitando permiso de notificaciones...');
        const permission = await Notification.requestPermission();
        
        console.log('[NOTIF] Resultado de permiso:', permission);
        return permission;
    } catch (error) {
        console.error('[NOTIF] Error solicitando permiso:', error);
        return 'denied';
    }
}

/**
 * Muestra una notificación local
 * 
 * Las notificaciones locales se muestran inmediatamente
 * sin necesidad de un servidor.
 * 
 * @param {string} title - Título de la notificación
 * @param {object} options - Opciones de la notificación
 * @returns {Promise<Notification|null>} - La notificación creada
 * 
 * Ejemplo:
 * showLocalNotification('¡Hola!', {
 *   body: 'Esta es una notificación de prueba',
 *   icon: './icons/icon-192.svg',
 *   badge: './icons/icon-192.svg',
 *   tag: 'test-notification'
 * });
 */
async function showLocalNotification(title, options = {}) {
    if (!isNotificationSupported()) {
        console.warn('[NOTIF] Notificaciones no soportadas');
        return null;
    }
    
    // Verificar permiso
    if (Notification.permission !== 'granted') {
        console.warn('[NOTIF] Permiso de notificaciones no otorgado');
        return null;
    }
    
    try {
        console.log('[NOTIF] Mostrando notificación local:', title);
        
        // Opciones por defecto
        const defaultOptions = {
            icon: './icons/icon-192.svg',
            badge: './icons/icon-192.svg',
            tag: 'local-notification',
            requireInteraction: false,
            ...options
        };
        
        // Mostrar notificación
        const notification = new Notification(title, defaultOptions);
        
        // Manejar clic en la notificación
        notification.addEventListener('click', () => {
            console.log('[NOTIF] Notificación clickeada');
            notification.close();
            window.focus();
        });
        
        return notification;
    } catch (error) {
        console.error('[NOTIF] Error mostrando notificación:', error);
        return null;
    }
}

/**
 * Activar notificaciones locales
 * 
 * Este proceso:
 * 1. Solicita permiso de notificaciones
 * 2. Muestra una notificación de confirmación
 * 3. Guarda el estado en localStorage
 * 
 * Las notificaciones locales funcionan sin necesidad de servidor
 * y son perfectas para el desarrollo y testing.
 * 
 * @returns {Promise<void>}
 */
async function subscribeToPushNotifications() {
    if (!isNotificationSupported()) {
        console.warn('[NOTIF] Notificaciones no soportadas');
        throw new Error('Notificaciones no soportadas en este navegador');
    }
    
    try {
        console.log('[NOTIF] Activando notificaciones locales...');
        
        // Paso 1: Solicitar permiso
        const permission = await requestNotificationPermission();
        
        if (permission !== 'granted') {
            throw new Error('Permiso de notificaciones rechazado por el usuario');
        }
        
        // Paso 2: Guardar estado en localStorage
        localStorage.setItem('notificationsEnabled', 'true');
        console.log('[NOTIF] Notificaciones activadas y guardadas');
        
        // Paso 3: Mostrar notificación de confirmación
        await showLocalNotification('🔔 Notificaciones Activadas', {
            body: 'Recibirás notificaciones sobre nuevos platos y ofertas',
            tag: 'subscription-confirmation'
        });
        
        // Mostrar notificaciones de ejemplo
        setTimeout(() => {
            showLocalNotification('🌮 Nuevo Plato', {
                body: 'Acabamos de agregar Tacos al Pastor',
                tag: 'example-1'
            });
        }, 2000);
        
        setTimeout(() => {
            showLocalNotification('🍰 Oferta Especial', {
                body: 'Descuento 20% en postres',
                tag: 'example-2'
            });
        }, 4000);
        
    } catch (error) {
        console.error('[NOTIF] Error activando notificaciones:', error);
        
        // Mostrar notificación de error
        await showLocalNotification('❌ Error en Notificaciones', {
            body: error.message || 'No se pudo activar las notificaciones',
            tag: 'subscription-error'
        });
        
        throw error;
    }
}

/**
 * Desactivar notificaciones locales
 * 
 * @returns {Promise<void>}
 */
async function unsubscribeFromPushNotifications() {
    if (!isNotificationSupported()) {
        console.warn('[NOTIF] Notificaciones no soportadas');
        return;
    }
    
    try {
        console.log('[NOTIF] Desactivando notificaciones...');
        
        // Eliminar estado de localStorage
        localStorage.removeItem('notificationsEnabled');
        
        await showLocalNotification('🔕 Notificaciones Desactivadas', {
            body: 'No recibirás más notificaciones',
            tag: 'unsubscription-confirmation'
        });
        
        console.log('[NOTIF] Notificaciones desactivadas');
        
    } catch (error) {
        console.error('[NOTIF] Error desactivando notificaciones:', error);
        throw error;
    }
}

/**
 * Obtiene el estado de suscripción actual
 * 
 * @returns {boolean} - true si está habilitado, false si no
 */
function isSubscribedToPushNotifications() {
    return localStorage.getItem('notificationsEnabled') === 'true';
}

// ============================================================================
// FUNCIONES PARA DESARROLLO
// ============================================================================

/**
 * Función para probar notificaciones locales
 * 
 * Uso en consola: testLocalNotification()
 */
async function testLocalNotification() {
    console.log('[NOTIF] Probando notificación local...');
    
    const permission = await requestNotificationPermission();
    
    if (permission === 'granted') {
        await showLocalNotification('✅ ¡Prueba de Notificación!', {
            body: 'Si ves esto, las notificaciones funcionan correctamente',
            icon: './icons/icon-192.svg',
            badge: './icons/icon-192.svg',
        });
    } else {
        console.log('[NOTIF] Permiso rechazado o bloqueado');
    }
}

/**
 * Función para ver el estado de notificaciones
 * 
 * Uso en consola: showNotificationStatus()
 */
function showNotificationStatus() {
    console.log('[NOTIF] === Estado de Notificaciones ===');
    console.log('[NOTIF] Soportadas:', isNotificationSupported());
    console.log('[NOTIF] Permiso:', Notification.permission);
    console.log('[NOTIF] Habilitadas:', isSubscribedToPushNotifications());
}

// ============================================================================
// EXPORTAR FUNCIONES
// ============================================================================

// Las funciones están disponibles globalmente en el navegador
// Puedes usarlas en la consola del navegador para debugging
