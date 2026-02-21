# 📢 Endpoint WordPress para Enviar Notificaciones

## 🎯 Objetivo

Crear un endpoint simple en WordPress que la PWA pueda llamar para enviar notificaciones a los clientes.

---

## 📋 Paso 1: Crear el Endpoint en WordPress

### Opción A: Agregar a `functions.php` del tema

Abre tu tema WordPress y ve a:

```
wp-content/themes/tu-tema/functions.php
```

Agrega este código al final:

```php
<?php
/**
 * Endpoint para enviar notificaciones a los clientes
 * 
 * Uso:
 * POST /wp-json/api/v1/notifications/send
 * 
 * Body:
 * {
 *   "title": "Nuevo Plato",
 *   "body": "Acabamos de agregar Tacos al Pastor",
 *   "icon": "🌮"
 * }
 */

add_action('rest_api_init', function() {
    register_rest_route('api/v1', '/notifications/send', array(
        'methods' => 'POST',
        'callback' => 'send_notification_to_clients',
        'permission_callback' => '__return_true' // En producción, validar permisos
    ));
});

/**
 * Callback para enviar notificaciones
 */
function send_notification_to_clients($request) {
    $params = $request->get_json_params();
    
    // Validar parámetros
    if (empty($params['title']) || empty($params['body'])) {
        return new WP_Error('invalid_params', 'Faltan parámetros', array('status' => 400));
    }
    
    $title = sanitize_text_field($params['title']);
    $body = sanitize_text_field($params['body']);
    $icon = isset($params['icon']) ? sanitize_text_field($params['icon']) : '🔔';
    
    // Registrar en log (opcional)
    error_log('[NOTIF] Notificación enviada: ' . $title . ' - ' . $body);
    
    // Retornar respuesta
    return array(
        'success' => true,
        'message' => 'Notificación enviada',
        'data' => array(
            'title' => $title,
            'body' => $body,
            'icon' => $icon,
            'timestamp' => current_time('mysql')
        )
    );
}
?>
```

---

## 📋 Paso 2: Crear Función en la PWA para Enviar Notificaciones

Crea un nuevo archivo `js/server-notifications.js`:

```javascript
/**
 * server-notifications.js - Enviar notificaciones desde el servidor
 * 
 * Este archivo contiene funciones para enviar notificaciones
 * desde WordPress a los clientes PWA.
 */

/**
 * Envía una notificación desde el servidor
 * 
 * @param {string} title - Título de la notificación
 * @param {string} body - Cuerpo de la notificación
 * @param {string} icon - Emoji o icono (opcional)
 * @returns {Promise<void>}
 */
async function sendNotificationFromServer(title, body, icon = '🔔') {
    try {
        console.log('[SERVER-NOTIF] Enviando notificación desde servidor...');
        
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
        }
        
        return data;
        
    } catch (error) {
        console.error('[SERVER-NOTIF] Error enviando notificación:', error);
        throw error;
    }
}

/**
 * Función de prueba para enviar notificaciones desde consola
 * 
 * Uso en DevTools Console:
 * testServerNotification()
 */
async function testServerNotification() {
    try {
        console.log('[SERVER-NOTIF] Probando notificación desde servidor...');
        
        // Notificación 1
        await sendNotificationFromServer(
            'Nuevo Plato',
            'Acabamos de agregar Tacos al Pastor',
            '🌮'
        );
        
        // Notificación 2 (después de 3 segundos)
        setTimeout(() => {
            sendNotificationFromServer(
                'Oferta Especial',
                'Descuento 20% en postres',
                '🍰'
            );
        }, 3000);
        
        // Notificación 3 (después de 6 segundos)
        setTimeout(() => {
            sendNotificationFromServer(
                'Bienvenida',
                'Gracias por usar nuestro menú digital',
                '🎉'
            );
        }, 6000);
        
    } catch (error) {
        console.error('[SERVER-NOTIF] Error en prueba:', error);
    }
}
```

---

## 📋 Paso 3: Incluir el Script en index.html

Abre `index.html` y agrega el script después de `notifications.js`:

```html
<!-- Scripts de la aplicación -->
<script src="./js/config.js"></script>
<script src="./js/api.js"></script>
<script src="./js/notifications.js"></script>
<script src="./js/server-notifications.js"></script>  <!-- ← AGREGAR ESTA LÍNEA -->
<script src="./js/app.js"></script>
<script src="./js/sw-register.js"></script>
```

---

## 🧪 Paso 4: Probar en DevTools Console

### Opción A: Enviar una notificación simple

```javascript
sendNotificationFromServer(
    'Nuevo Plato',
    'Acabamos de agregar Tacos al Pastor',
    '🌮'
)
```

### Opción B: Enviar múltiples notificaciones

```javascript
testServerNotification()
```

### Opción C: Enviar desde cURL (para probar el endpoint)

```bash
curl -X POST https://devday.demo.gt/wp-json/api/v1/notifications/send \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Nuevo Plato",
    "body": "Acabamos de agregar Tacos al Pastor",
    "icon": "🌮"
  }'
```

---

## 📊 Flujo Completo

```
1. Usuario abre PWA
   ↓
2. Usuario hace clic en "Notificaciones" → Activa notificaciones
   ↓
3. (Desde WordPress Admin o cURL )
   Envía POST a /wp-json/api/v1/notifications/send
   ↓
4. PWA recibe la solicitud
   ↓
5. PWA muestra la notificación al usuario
   ↓
6. Usuario ve la notificación en su pantalla
```

---

## 🎯 Para el Workshop

### Demo Rápida (2 minutos):

1. **Abre DevTools Console**

1. **Ejecuta:**

   ```javascript
   testServerNotification()
   ```

1. **Muestra 3 notificaciones automáticamente**

1. **Explica cómo funciona**

---

## 🔒 Seguridad (Para Producción)

En `functions.php`, cambia:

```php
// ❌ Inseguro (permite a cualquiera)
'permission_callback' => '__return_true'

// ✅ Seguro (solo usuarios autenticados)
'permission_callback' => function() {
    return current_user_can('manage_options');
}

// ✅ Más seguro (con API key)
'permission_callback' => function($request) {
    $api_key = $request->get_header('X-API-Key');
    return $api_key === 'tu-api-key-secreta';
}
```

---

## 📝 Ejemplo Completo en WordPress

Si quieres enviar notificaciones automáticamente cuando se crea un nuevo plato:

```php
// En functions.php
add_action('save_post_dish', function($post_id) {
    $post = get_post($post_id);
    
    // Enviar notificación
    do_action('send_notification', array(
        'title' => 'Nuevo Plato: ' . $post->post_title,
        'body' => 'Acabamos de agregar un nuevo plato a nuestro menú',
        'icon' => '🍽️'
    ));
});
```

---

## ✅ Verificación

En DevTools Console:

```javascript
// Verificar que CONFIG está disponible
console.log('API URL:', CONFIG.apiBaseUrl)

// Verificar que la función existe
console.log('Función disponible:', typeof sendNotificationFromServer)

// Probar
testServerNotification()
```

---

## 🎉 ¡Listo!

Ahora puedes:

- ✅ Enviar notificaciones desde WordPress

- ✅ Mostrarlas en la PWA

- ✅ Demostrar en el workshop

- ✅ Sin servicios adicionales

- ✅ 100% JavaScript puro

---

**Próximo paso:** Crear un botón en la PWA para enviar notificaciones de prueba

