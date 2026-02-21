# 🔄 Guía de Prueba - Sincronización en Segundo Plano

## 🎯 Objetivo

Probar que los datos se guardan localmente cuando estás offline y se sincronizan automáticamente cuando vuelves online.

---

## 📋 Prueba 1: Sincronización Básica (Online)

### Paso 1: Abre DevTools Console
```
F12 → Console
```

### Paso 2: Ejecuta la prueba
```javascript
testSyncQueue()
```

### Paso 3: Observa la consola
Deberías ver:
```
[SYNC] Agregando a cola de sincronización: add-to-cart
[SYNC] Elemento agregado a cola. Total en cola: 1
[SYNC] Estamos online, intentando sincronizar...
[SYNC] Sincronizando: add-to-cart
```

### Paso 4: Verifica los toasts
Deberías ver toasts de:
- 📝 "Guardado" (cuando se agrega a la cola)
- ✅ "Sincronizado" (cuando se envía al servidor)

---

## 📋 Prueba 2: Sincronización Offline (Recomendada)

### Paso 1: Abre DevTools
```
F12 → Network tab
```

### Paso 2: Marca "Offline"
En la pestaña Network, busca el checkbox "Offline" y márcalo.

### Paso 3: Abre Console
```
F12 → Console
```

### Paso 4: Agrega elementos a la cola (offline)
```javascript
addToSyncQueue('add-to-cart', {
    dishId: 1,
    name: 'Tacos al Pastor',
    quantity: 2,
    price: 12.99
}, '/wp-json/api/v1/cart/add')
```

### Paso 5: Observa
Deberías ver:
- Toast: 📝 "Guardado"
- Consola: `[SYNC] Estamos offline`
- Toast: 📴 "Offline"

### Paso 6: Verifica la cola
```javascript
getSyncStatus()
```

Deberías ver:
```
{
  total: 1,
  pending: 1,
  retrying: 0,
  online: false
}
```

### Paso 7: Desmarca "Offline"
En DevTools Network, desmarca el checkbox "Offline".

### Paso 8: Observa la sincronización automática
Deberías ver:
- Toast: ✅ "Online"
- Consola: `[SYNC] ✅ Volvimos online`
- Consola: `[SYNC] Sincronizando...`
- Toast: ✅ "Sincronizado"

---

## 📋 Prueba 3: Múltiples Elementos

### Paso 1: Agrega varios elementos (offline)
```javascript
// Primero, marca offline en DevTools

addToSyncQueue('add-to-cart', {
    dishId: 1,
    name: 'Tacos',
    quantity: 2
}, '/wp-json/api/v1/cart/add')

addToSyncQueue('add-to-cart', {
    dishId: 2,
    name: 'Enchiladas',
    quantity: 1
}, '/wp-json/api/v1/cart/add')

addToSyncQueue('save-comment', {
    dishId: 1,
    comment: 'Muy bueno',
    rating: 5
}, '/wp-json/api/v1/dishes/comment')
```

### Paso 2: Verifica la cola
```javascript
getSyncQueue()
```

Deberías ver 3 elementos en la cola.

### Paso 3: Vuelve online
Desmarca "Offline" en DevTools.

### Paso 4: Observa la sincronización
Todos los elementos se sincronizarán automáticamente.

---

## 📋 Prueba 4: Manejo de Errores

### Paso 1: Agrega un elemento con endpoint inválido
```javascript
addToSyncQueue('test', {
    data: 'test'
}, '/api/invalid-endpoint')
```

### Paso 2: Observa el reintento
El sistema intentará sincronizar hasta 3 veces.

### Paso 3: Verifica la cola
```javascript
getSyncQueue()
```

El elemento mostrará `retries: 1, 2, 3` hasta alcanzar el máximo.

---

## 🧪 Funciones de Prueba

### Prueba rápida
```javascript
testSyncQueue()
```

### Ver estado
```javascript
getSyncStatus()
```

### Ver cola completa
```javascript
getSyncQueue()
```

### Limpiar cola
```javascript
clearSyncQueue()
```

### Info de debug
```javascript
debugSync()
```

### Ver funciones disponibles
```javascript
showSyncFunctions()
```

---

## 📊 Flujo Completo

```
1. Usuario agrega item al carrito (offline)
   ↓
2. Se guarda en localStorage
   ↓
3. Se muestra toast: 📝 "Guardado"
   ↓
4. Usuario vuelve online
   ↓
5. Se dispara evento 'online'
   ↓
6. Se sincroniza automáticamente
   ↓
7. Se muestra toast: ✅ "Sincronizado"
   ↓
8. Datos se envían al servidor
```

---

## ✅ Verificación

| Paso | Esperado | Resultado |
|------|----------|-----------|
| Agregar offline | Toast 📝 | ✅ |
| Volver online | Toast ✅ | ✅ |
| Sincronizar | Datos enviados | ✅ |
| Limpiar cola | Cola vacía | ✅ |

---

## 🎯 Para el Workshop

**Tiempo:** 5 minutos

1. Marca offline en DevTools
2. Ejecuta: `testSyncQueue()`
3. Desmarca offline
4. Muestra los toasts y la sincronización automática
5. Explica: "Así los usuarios pueden usar la app offline"

---

## 📝 Casos de Uso Reales

### Carrito de Compras
```javascript
addToSyncQueue('add-to-cart', {
    dishId: 123,
    quantity: 2,
    price: 15.99
}, '/wp-json/api/v1/cart/add')
```

### Comentarios
```javascript
addToSyncQueue('save-comment', {
    dishId: 123,
    comment: 'Muy bueno',
    rating: 5
}, '/wp-json/api/v1/dishes/comment')
```

### Preferencias
```javascript
addToSyncQueue('save-preferences', {
    userId: 123,
    theme: 'dark',
    notifications: true
}, '/wp-json/api/v1/user/preferences')
```

---

## 🔒 Notas de Seguridad

- Los datos se guardan en localStorage (no encriptados)
- Para datos sensibles, usar IndexedDB con encriptación
- Validar datos en el servidor antes de procesar
- Implementar autenticación en los endpoints

---

## 🚀 Próximos Pasos

1. Integrar con carrito de compras real
2. Agregar persistencia con IndexedDB
3. Implementar sincronización periódica
4. Agregar notificaciones de sincronización
5. Monitorear sincronización fallida

---

**Estado:** ✅ Listo para Pruebas
