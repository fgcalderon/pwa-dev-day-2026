# 🔔 Guía de Prueba - Notificaciones

## Paso 1: Abrir la PWA

```
http://127.0.0.1:5500
```

---

## Paso 2: Hacer Clic en el Botón "Notificaciones"

En la navbar, verás un botón con el icono 🔔 **Notificaciones**

Haz clic en él.

---

## Paso 3: Permitir Notificaciones

El navegador mostrará un diálogo pidiendo permiso:

```
127.0.0.1 quiere mostrarte notificaciones
[Bloquear] [Permitir]
```

Haz clic en **[Permitir]**

---

## Paso 4: Verificar en DevTools

Abre DevTools (F12) y ve a la pestaña **Console**

Deberías ver:

```
[NOTIF] Solicitando permiso de notificaciones...
[NOTIF] Resultado de permiso: granted
[NOTIF] Iniciando suscripción a notificaciones push...
[NOTIF] Suscripción creada: PushSubscription {...}
[NOTIF] Suscripción a notificaciones push completada
[NOTIF] Mostrando notificación local: Notificaciones Activadas
```

---

## Paso 5: Ver la Notificación

Debería aparecer una notificación en la esquina inferior derecha:

```
┌─────────────────────────────────┐
│ 🌮 PWA Menu Digital             │
├─────────────────────────────────┤
│ Notificaciones Activadas        │
│ Recibirás notificaciones sobre  │
│ nuevos platos y ofertas         │
└─────────────────────────────────┘
```

---

## Paso 6: Hacer Clic en la Notificación

Haz clic en la notificación. Debería:
- ✅ Cerrar la notificación
- ✅ Traer la ventana al frente
- ✅ Mostrar en consola: `[NOTIF] Notificación clickeada`

---

## 🧪 Pruebas Adicionales

### Prueba 1: Probar en Offline

1. Abre DevTools → Network → Offline
2. Haz clic en "Notificaciones" de nuevo
3. La notificación debería funcionar igual (está en el navegador local)

### Prueba 2: Probar Múltiples Notificaciones

En DevTools Console, ejecuta:

```javascript
// Notificación 1
showLocalNotification('🌮 Nuevo Plato', {
    body: 'Acabamos de agregar Tacos al Pastor',
    tag: 'new-dish-1'
});

// Notificación 2 (después de 2 segundos)
setTimeout(() => {
    showLocalNotification('🍰 Oferta Especial', {
        body: 'Descuento 20% en postres',
        tag: 'offer-1'
    });
}, 2000);

// Notificación 3 (después de 4 segundos)
setTimeout(() => {
    showLocalNotification('🎉 Bienvenida', {
        body: 'Gracias por usar nuestro menú digital',
        tag: 'welcome'
    });
}, 4000);
```

---

## 🔍 Verificar Permisos

En DevTools → Application → Manifest

Debería mostrar:

```
Permissions:
- notifications: granted
```

---

## ⚙️ Configuración de Notificaciones

### Cambiar Icono

En `notifications.js`, línea 104:

```javascript
const defaultOptions = {
    icon: './icons/icon-192.svg',  // ← Cambiar aquí
    badge: './icons/icon-192.svg',
    ...
};
```

### Cambiar Sonido

```javascript
showLocalNotification('Título', {
    body: 'Cuerpo',
    tag: 'mi-notificacion',
    // sound: './sounds/notification.mp3'  // Descomentar si tienes sonido
});
```

### Hacer Notificación Persistente

```javascript
showLocalNotification('Importante', {
    body: 'Esta notificación requiere interacción',
    requireInteraction: true  // ← No se cierra automáticamente
});
```

---

## 📱 Notificaciones en Móvil

### iOS (Safari)

1. Instala la PWA en pantalla de inicio
2. Abre la PWA
3. Haz clic en "Notificaciones"
4. Permite notificaciones
5. Las notificaciones aparecerán en el centro de notificaciones

### Android (Chrome)

1. Instala la PWA
2. Abre la PWA
3. Haz clic en "Notificaciones"
4. Permite notificaciones
5. Las notificaciones aparecerán en la bandeja

---

## 🐛 Solución de Problemas

### Problema: No aparece el diálogo de permiso

**Solución:**
- Verifica que estés usando HTTPS (o localhost)
- Recarga la página (Ctrl+Shift+R)
- Verifica que el navegador soporta notificaciones

### Problema: Permiso bloqueado

**Solución:**
- Chrome: Haz clic en el icono de candado en la barra de direcciones
- Busca "Notificaciones"
- Cambia a "Permitir"
- Recarga la página

### Problema: La notificación no aparece

**Solución:**
- Verifica que el permiso es "granted"
- Verifica que `isNotificationSupported()` retorna true
- Verifica que `Notification.permission === 'granted'`

---

## 📊 Verificación Completa

Ejecuta esto en DevTools Console:

```javascript
console.log('=== VERIFICACIÓN DE NOTIFICACIONES ===');
console.log('Soportado:', 'Notification' in window);
console.log('Permiso:', Notification.permission);
console.log('Service Worker:', navigator.serviceWorker.controller ? 'Activo' : 'Inactivo');

// Probar notificación
if (Notification.permission === 'granted') {
    showLocalNotification('✅ Notificaciones Funcionando', {
        body: 'Todo está configurado correctamente'
    });
} else {
    console.warn('Permiso no otorgado');
}
```

---

## 🎯 Resumen

| Paso | Acción | Resultado |
|------|--------|-----------|
| 1 | Abrir PWA | PWA cargada |
| 2 | Clic en "Notificaciones" | Diálogo de permiso |
| 3 | Permitir | Permiso otorgado |
| 4 | Verificar Console | Logs de éxito |
| 5 | Ver notificación | Notificación visible |
| 6 | Clic en notificación | Notificación cerrada |

---

## ✅ Notificaciones Funcionando

Si completaste todos los pasos y viste la notificación, ¡las notificaciones están funcionando correctamente! 🎉

---

## 📚 Recursos

- [MDN - Notifications API](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API)
- [MDN - Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API)
- [Web.dev - Notifications](https://web.dev/notifications/)

---

**Próximo paso:** Probar sincronización en segundo plano 🔄
