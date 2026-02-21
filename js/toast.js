/**
 * toast.js - Sistema de Alertas Visuales (Toast/Banner)
 * 
 * Muestra notificaciones visuales en la parte superior de la pantalla
 * sin interrumpir la experiencia del usuario.
 */

// ============================================================================
// ESTILOS DEL TOAST
// ============================================================================

// Inyectar estilos CSS si no existen
function injectToastStyles() {
    if (document.getElementById('toast-styles')) {
        return; // Ya están inyectados
    }
    
    const style = document.createElement('style');
    style.id = 'toast-styles';
    style.textContent = `
        /* Toast Container */
        #toast-container {
            position: fixed;
            top: 80px;
            right: 20px;
            z-index: 9999;
            display: flex;
            flex-direction: column;
            gap: 10px;
            max-width: 400px;
        }
        
        /* Toast Individual */
        .toast {
            background: white;
            border-radius: 8px;
            padding: 16px 20px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            display: flex;
            align-items: center;
            gap: 12px;
            animation: slideIn 0.3s ease-out;
            border-left: 4px solid #10b981;
        }
        
        /* Variantes de Toast */
        .toast.success {
            border-left-color: #10b981;
            background: #f0fdf4;
        }
        
        .toast.error {
            border-left-color: #ef4444;
            background: #fef2f2;
        }
        
        .toast.warning {
            border-left-color: #f59e0b;
            background: #fffbeb;
        }
        
        .toast.info {
            border-left-color: #3b82f6;
            background: #eff6ff;
        }
        
        /* Icono del Toast */
        .toast-icon {
            font-size: 20px;
            flex-shrink: 0;
        }
        
        /* Contenido del Toast */
        .toast-content {
            flex: 1;
        }
        
        .toast-title {
            font-weight: 600;
            font-size: 14px;
            margin: 0 0 4px 0;
            color: #1f2937;
        }
        
        .toast.success .toast-title {
            color: #065f46;
        }
        
        .toast.error .toast-title {
            color: #7f1d1d;
        }
        
        .toast.warning .toast-title {
            color: #78350f;
        }
        
        .toast.info .toast-title {
            color: #0c2340;
        }
        
        .toast-message {
            font-size: 13px;
            margin: 0;
            color: #6b7280;
        }
        
        .toast.success .toast-message {
            color: #047857;
        }
        
        .toast.error .toast-message {
            color: #dc2626;
        }
        
        .toast.warning .toast-message {
            color: #d97706;
        }
        
        .toast.info .toast-message {
            color: #2563eb;
        }
        
        /* Botón Cerrar */
        .toast-close {
            background: none;
            border: none;
            color: #9ca3af;
            cursor: pointer;
            font-size: 18px;
            padding: 0;
            flex-shrink: 0;
            transition: color 0.2s;
        }
        
        .toast-close:hover {
            color: #6b7280;
        }
        
        /* Animaciones */
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        
        .toast.removing {
            animation: slideOut 0.3s ease-out;
        }
        
        /* Responsive */
        @media (max-width: 640px) {
            #toast-container {
                left: 10px;
                right: 10px;
                max-width: none;
            }
            
            .toast {
                padding: 12px 16px;
            }
        }
    `;
    
    document.head.appendChild(style);
}

// ============================================================================
// FUNCIONES PRINCIPALES
// ============================================================================

/**
 * Obtiene o crea el contenedor de toasts
 * 
 * @returns {HTMLElement} - Contenedor de toasts
 */
function getToastContainer() {
    let container = document.getElementById('toast-container');
    
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }
    
    return container;
}

/**
 * Muestra un toast/alerta visual
 * 
 * @param {string} title - Título del toast
 * @param {string} message - Mensaje del toast
 * @param {string} type - Tipo: 'success', 'error', 'warning', 'info'
 * @param {number} duration - Duración en ms (0 = no se cierra automáticamente)
 * @returns {HTMLElement} - Elemento del toast
 * 
 * Ejemplos:
 * showToast('Éxito', 'Notificación enviada', 'success', 3000)
 * showToast('Error', 'No se pudo enviar', 'error', 3000)
 * showToast('Advertencia', 'Esto es importante', 'warning', 5000)
 * showToast('Información', 'Nuevo plato disponible', 'info', 3000)
 */
function showToast(title, message, type = 'info', duration = 3000) {
    // Inyectar estilos si no existen
    injectToastStyles();
    
    // Obtener contenedor
    const container = getToastContainer();
    
    // Crear elemento toast
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Mapear iconos según tipo
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    const icon = icons[type] || icons.info;
    
    // Crear contenido
    toast.innerHTML = `
        <span class="toast-icon">${icon}</span>
        <div class="toast-content">
            <p class="toast-title">${title}</p>
            <p class="toast-message">${message}</p>
        </div>
        <button class="toast-close" aria-label="Cerrar">×</button>
    `;
    
    // Agregar al contenedor
    container.appendChild(toast);
    
    // Manejar clic en cerrar
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
        removeToast(toast);
    });
    
    // Auto-cerrar después de la duración especificada
    if (duration > 0) {
        setTimeout(() => {
            removeToast(toast);
        }, duration);
    }
    
    console.log(`[TOAST] ${type.toUpperCase()}: ${title} - ${message}`);
    
    return toast;
}

/**
 * Elimina un toast con animación
 * 
 * @param {HTMLElement} toast - Elemento del toast
 */
function removeToast(toast) {
    toast.classList.add('removing');
    
    setTimeout(() => {
        toast.remove();
    }, 300);
}

/**
 * Muestra un toast de éxito
 * 
 * @param {string} title - Título
 * @param {string} message - Mensaje
 * @param {number} duration - Duración en ms
 * @returns {HTMLElement}
 */
function showSuccessToast(title, message, duration = 3000) {
    return showToast(title, message, 'success', duration);
}

/**
 * Muestra un toast de error
 * 
 * @param {string} title - Título
 * @param {string} message - Mensaje
 * @param {number} duration - Duración en ms (0 = no se cierra)
 * @returns {HTMLElement}
 */
function showErrorToast(title, message, duration = 5000) {
    return showToast(title, message, 'error', duration);
}

/**
 * Muestra un toast de advertencia
 * 
 * @param {string} title - Título
 * @param {string} message - Mensaje
 * @param {number} duration - Duración en ms
 * @returns {HTMLElement}
 */
function showWarningToast(title, message, duration = 4000) {
    return showToast(title, message, 'warning', duration);
}

/**
 * Muestra un toast de información
 * 
 * @param {string} title - Título
 * @param {string} message - Mensaje
 * @param {number} duration - Duración en ms
 * @returns {HTMLElement}
 */
function showInfoToast(title, message, duration = 3000) {
    return showToast(title, message, 'info', duration);
}

/**
 * Cierra todos los toasts
 */
function closeAllToasts() {
    const container = document.getElementById('toast-container');
    if (container) {
        const toasts = container.querySelectorAll('.toast');
        toasts.forEach(toast => removeToast(toast));
    }
}

// ============================================================================
// FUNCIONES DE PRUEBA
// ============================================================================

/**
 * Prueba todos los tipos de toasts
 * 
 * Uso en DevTools Console:
 * testAllToasts()
 */
function testAllToasts() {
    console.log('[TOAST] Probando todos los tipos de toasts...');
    
    // Éxito
    setTimeout(() => {
        showSuccessToast('✅ Éxito', 'Esta es una notificación de éxito', 3000);
    }, 500);
    
    // Información
    setTimeout(() => {
        showInfoToast('ℹ️ Información', 'Este es un mensaje informativo', 3000);
    }, 2000);
    
    // Advertencia
    setTimeout(() => {
        showWarningToast('⚠️ Advertencia', 'Esto requiere tu atención', 3000);
    }, 3500);
    
    // Error
    setTimeout(() => {
        showErrorToast('❌ Error', 'Algo salió mal', 0); // No se cierra automáticamente
    }, 5000);
}

/**
 * Muestra información de debug
 * 
 * Uso en DevTools Console:
 * debugToasts()
 */
function debugToasts() {
    console.log('[TOAST] === DEBUG INFO ===');
    console.log('[TOAST] showToast disponible:', typeof showToast !== 'undefined');
    console.log('[TOAST] showSuccessToast disponible:', typeof showSuccessToast !== 'undefined');
    console.log('[TOAST] showErrorToast disponible:', typeof showErrorToast !== 'undefined');
    console.log('[TOAST] showWarningToast disponible:', typeof showWarningToast !== 'undefined');
    console.log('[TOAST] showInfoToast disponible:', typeof showInfoToast !== 'undefined');
    console.log('[TOAST] closeAllToasts disponible:', typeof closeAllToasts !== 'undefined');
}

// ============================================================================
// INICIALIZACIÓN
// ============================================================================

console.log('[TOAST] Módulo de toasts cargado');
