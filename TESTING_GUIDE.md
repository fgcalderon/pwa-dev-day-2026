# Guía de Pruebas: PWA Vanilla JS

## 📋 Introducción

Esta guía te ayudará a probar todas las funcionalidades de la PWA Vanilla JS paso a paso.

---

## 1. Preparación Inicial

### 1.1 Verificar que el servidor está corriendo

```bash
cd version-vanilla
python3 -m http.server 8000
# Output: Serving HTTP on 0.0.0.0 port 8000
```

### 1.2 Abrir en navegador

```
http://localhost:8000
```

### 1.3 Abrir DevTools

```
F12 (Windows/Linux) o Cmd+Option+I (Mac)
```

---

## 2. Pruebas de Interfaz Básica

### 2.1 Verificar que la página carga correctamente

**Pasos:**
1. Recarga la página (Ctrl+R o Cmd+R)
2. Espera a que cargue completamente

**Verificar:**
- ✅ Navbar visible con logo y estado online/offline
- ✅ Título "Menú Digital"
- ✅ Botones de categorías visibles
- ✅ Lista de platos cargada
- ✅ Cada plato muestra: nombre, descripción, precio, nivel de picante

**Resultado esperado:**
```
Página cargada exitosamente
Platos visibles: 15+
Estado: ONLINE (verde)
```

### 2.2 Verificar responsive design

**Pasos:**
1. DevTools → Toggle device toolbar (Ctrl+Shift+M)
2. Prueba diferentes tamaños:
   - iPhone 12 (390x844)
   - iPad (768x1024)
   - Desktop (1920x1080)

**Verificar:**
- ✅ Navbar se adapta al tamaño
- ✅ Platos se muestran en grid responsivo
- ✅ Botones son clickeables en móvil
- ✅ Texto es legible

**Resultado esperado:**
```
Interfaz se adapta correctamente a todos los tamaños
Sin scroll horizontal innecesario
Botones fáciles de clickear en móvil
```

---

## 3. Pruebas de Funcionalidad

### 3.1 Filtrar por categoría

**Pasos:**
1. Haz clic en botón "🌮 Tacos"
2. Observa la lista de platos
3. Haz clic en otra categoría "🍲 Enchiladas"
4. Haz clic en "Todos" para ver todos los platos

**Verificar:**
- ✅ Solo muestra platos de la categoría seleccionada
- ✅ El botón de categoría se resalta
- ✅ La lista se actualiza sin recargar
- ✅ "Todos" muestra todos los platos

**Resultado esperado:**
```
Categoría: Tacos → 3 platos
Categoría: Enchiladas → 2 platos
Categoría: Todos → 15 platos
```

### 3.2 Ver detalles del plato

**Pasos:**
1. Haz clic en un plato (ej: "Tacos al Pastor")
2. Observa los detalles mostrados

**Verificar:**
- ✅ Nombre del plato visible
- ✅ Descripción completa
- ✅ Precio mostrado
- ✅ Nivel de picante (🌶️ 🌶️ 🌶️)
- ✅ Indicador de vegetariano (si aplica)

**Resultado esperado:**
```
Tacos al Pastor
Precio: $8.99
Picante: 🌶️ 🌶️
Vegetariano: No
```

---

## 4. Pruebas de Service Worker

### 4.1 Verificar que el Service Worker está registrado

**Pasos:**
1. DevTools → Application → Service Workers
2. Observa el estado

**Verificar:**
- ✅ Service Worker está "activated and running"
- ✅ URL: `/service-worker.js`
- ✅ Estado: "activated"

**Resultado esperado:**
```
Service Worker
URL: http://localhost:8000/service-worker.js
Status: activated and running
```

### 4.2 Verificar caché

**Pasos:**
1. DevTools → Application → Cache Storage
2. Expande los cachés

**Verificar:**
- ✅ `pwa-menu-v1` - Contiene archivos estáticos
- ✅ `api-cache-v1` - Contiene respuestas de API
- ✅ `image-cache-v1` - Contiene imágenes

**Resultado esperado:**
```
Cache Storage
├── pwa-menu-v1 (5+ archivos)
├── api-cache-v1 (2+ archivos)
└── image-cache-v1 (1+ archivos)
```

### 4.3 Probar modo offline

**Pasos:**
1. DevTools → Network → Offline
2. Recarga la página (Ctrl+R)
3. Observa que la página sigue funcionando
4. Vuelve a conectar: DevTools → Network → Online

**Verificar:**
- ✅ La página carga desde caché
- ✅ Los platos se muestran
- ✅ El filtrado funciona
- ✅ Estado muestra "OFFLINE" en rojo
- ✅ Al conectar, vuelve a "ONLINE"

**Resultado esperado:**
```
Modo OFFLINE
Página carga desde caché
Platos visibles
Estado: OFFLINE (rojo)

Modo ONLINE
Estado: ONLINE (verde)
```

---

## 5. Pruebas de Notificaciones Push

### 5.1 Habilitar notificaciones

**Pasos:**
1. Haz clic en botón "🔔 Notificaciones"
2. Acepta el permiso del navegador
3. Observa el mensaje de confirmación

**Verificar:**
- ✅ Aparece diálogo de permisos
- ✅ Después de aceptar, muestra "Notificaciones habilitadas"
- ✅ El botón cambia de estado

**Resultado esperado:**
```
Diálogo: "¿Permitir notificaciones?"
Respuesta: Aceptar
Resultado: "Notificaciones habilitadas ✓"
```

### 5.2 Recibir notificación de prueba

**Pasos:**
1. Con notificaciones habilitadas
2. Abre DevTools → Console
3. Ejecuta:
```javascript
// Enviar notificación de prueba
if ('serviceWorker' in navigator && 'Notification' in window) {
    navigator.serviceWorker.ready.then(registration => {
        registration.showNotification('Prueba PWA', {
            body: 'Esta es una notificación de prueba',
            icon: '/icons/icon-192.svg'
        });
    });
}
```

**Verificar:**
- ✅ Aparece notificación en la esquina
- ✅ Muestra título "Prueba PWA"
- ✅ Muestra el cuerpo del mensaje
- ✅ Muestra el icono

**Resultado esperado:**
```
Notificación emergente
Título: "Prueba PWA"
Cuerpo: "Esta es una notificación de prueba"
Icono: Visible
```

---

## 6. Pruebas de Background Sync

### 6.1 Habilitar sincronización

**Pasos:**
1. Haz clic en botón "🔄 Sincronizar"
2. Observa el mensaje de confirmación

**Verificar:**
- ✅ Muestra "Sincronización registrada"
- ✅ No hay errores en la consola
- ✅ El botón responde al click

**Resultado esperado:**
```
Sincronización registrada ✓
```

### 6.2 Verificar sincronización en DevTools

**Pasos:**
1. DevTools → Application → Service Workers
2. Busca "Background Sync" en la sección de eventos

**Verificar:**
- ✅ Background Sync está disponible
- ✅ Se registran eventos de sincronización

**Resultado esperado:**
```
Background Sync: Habilitado
Eventos: sync (registrados)
```

---

## 7. Pruebas de Integración con WordPress

### 7.1 Verificar que obtiene datos de WordPress

**Pasos:**
1. DevTools → Network
2. Recarga la página
3. Busca solicitudes a tu dominio WordPress

**Verificar:**
- ✅ Solicitud GET a `/wp-json/api/v1/menu/categories`
- ✅ Solicitud GET a `/wp-json/api/v1/menu/dishes`
- ✅ Respuestas con status 200 OK
- ✅ Datos incluyen emojis en categorías

**Resultado esperado:**
```
GET /wp-json/api/v1/menu/categories → 200 OK
Response: [{"id": 1, "name": "🌮 Tacos", ...}]

GET /wp-json/api/v1/menu/dishes → 200 OK
Response: [{"id": 1, "name": "Tacos al Pastor", ...}]
```

### 7.2 Verificar que los datos se cachean

**Pasos:**
1. DevTools → Network
2. Recarga la página (primera vez)
3. Observa que las solicitudes se completan
4. Desactiva la conexión (Offline)
5. Recarga la página
6. Observa que los datos se cargan desde caché

**Verificar:**
- ✅ Primera carga: Solicitudes a WordPress
- ✅ Modo offline: Datos desde caché
- ✅ Los datos son idénticos

**Resultado esperado:**
```
Primera carga: Desde WordPress
Modo offline: Desde caché
Datos: Idénticos
```

---

## 8. Pruebas de Instalación como App

### 8.1 Instalar en navegador

**Pasos (Chrome):**
1. Barra de direcciones → Icono de instalación
2. Haz clic en "Instalar"
3. Confirma

**Pasos (Firefox):**
1. Barra de direcciones → Icono de instalación
2. Haz clic en "Instalar"

**Pasos (Safari - iOS):**
1. Botón Compartir → "Agregar a la pantalla de inicio"

**Verificar:**
- ✅ La app se instala
- ✅ Aparece un icono en el escritorio/home
- ✅ Se abre en ventana de app (sin barra de navegación)
- ✅ El nombre y icono son correctos

**Resultado esperado:**
```
App instalada
Icono: Visible en escritorio
Nombre: "Menú Digital"
Se abre como app (sin navegador)
```

### 8.2 Verificar manifest.json

**Pasos:**
1. DevTools → Application → Manifest
2. Observa los datos

**Verificar:**
- ✅ Name: "Menú Digital"
- ✅ Short name: "Menú"
- ✅ Start URL: "/"
- ✅ Display: "standalone"
- ✅ Icons: Incluye 192x192 y 512x512
- ✅ Theme color: Verde (#22C55E)
- ✅ Background color: Negro (#0a0a0a)

**Resultado esperado:**
```
Manifest válido
Name: "Menú Digital"
Display: "standalone"
Icons: 2 (192x192, 512x512)
```

---

## 9. Pruebas de Rendimiento

### 9.1 Ejecutar Lighthouse

**Pasos:**
1. DevTools → Lighthouse
2. Selecciona "PWA"
3. Haz clic en "Analyze page load"
4. Espera a que termine

**Verificar:**
- ✅ PWA Score: 90+
- ✅ Performance: 80+
- ✅ Accessibility: 80+
- ✅ Best Practices: 80+
- ✅ SEO: 80+

**Resultado esperado:**
```
Lighthouse Report
PWA: 95/100 ✓
Performance: 90/100 ✓
Accessibility: 85/100 ✓
Best Practices: 90/100 ✓
SEO: 90/100 ✓
```

### 9.2 Verificar tiempo de carga

**Pasos:**
1. DevTools → Network
2. Recarga la página
3. Observa el tiempo total

**Verificar:**
- ✅ Tiempo total < 2 segundos (primera carga)
- ✅ Tiempo total < 1 segundo (desde caché)
- ✅ Tamaño total < 500KB

**Resultado esperado:**
```
Primera carga: 1.5s
Desde caché: 0.3s
Tamaño: 450KB
```

---

## 10. Pruebas en Dispositivo Móvil Real

### 10.1 Conectar dispositivo

**Pasos:**
1. Conecta tu teléfono a la misma red WiFi
2. Obtén tu IP local: `ipconfig getifaddr en0` (Mac) o `ipconfig` (Windows)
3. En el teléfono, abre: `http://TU_IP:8000`

### 10.2 Pruebas en móvil

**Verificar:**
- ✅ La página carga correctamente
- ✅ El diseño se adapta
- ✅ Los botones son clickeables
- ✅ Las categorías filtran correctamente
- ✅ Las notificaciones funcionan
- ✅ Se puede instalar como app

**Resultado esperado:**
```
Funciona perfectamente en móvil
Interfaz responsive
Todas las características disponibles
```

---

## 11. Checklist de Pruebas Completo

### Interfaz
- [ ] Página carga correctamente
- [ ] Diseño responsive
- [ ] Todos los platos visibles
- [ ] Emojis se muestran correctamente

### Funcionalidad
- [ ] Filtrado por categoría funciona
- [ ] Detalles del plato se muestran
- [ ] Búsqueda funciona (si existe)
- [ ] Botones responden

### Service Worker
- [ ] Service Worker registrado
- [ ] Caché creado correctamente
- [ ] Modo offline funciona
- [ ] Datos se cachean

### Notificaciones
- [ ] Permiso se solicita correctamente
- [ ] Notificaciones se envían
- [ ] Notificaciones se reciben

### Background Sync
- [ ] Sincronización se registra
- [ ] Sin errores en consola
- [ ] Funciona offline

### WordPress
- [ ] Datos se obtienen de WordPress
- [ ] Emojis en categorías
- [ ] Datos se cachean
- [ ] Funciona offline

### Instalación
- [ ] Se puede instalar como app
- [ ] Manifest es válido
- [ ] Icono se muestra
- [ ] Se abre como app

### Rendimiento
- [ ] Lighthouse PWA > 90
- [ ] Tiempo de carga < 2s
- [ ] Tamaño < 500KB

### Móvil
- [ ] Funciona en dispositivo real
- [ ] Interfaz responsive
- [ ] Todas las características disponibles

---

## 12. Solución de Problemas

### Problema: Service Worker no se registra

**Solución:**
1. Verifica que el archivo `service-worker.js` existe
2. Verifica que la URL es correcta en `sw-register.js`
3. Limpia el caché: DevTools → Storage → Clear site data
4. Recarga la página

### Problema: Caché no se crea

**Solución:**
1. Verifica que el Service Worker está activo
2. Recarga la página varias veces
3. Espera a que se complete el caché
4. Verifica en DevTools → Cache Storage

### Problema: Datos de WordPress no se cargan

**Solución:**
1. Verifica la URL en `js/api.js`
2. Verifica que WordPress está en línea
3. Verifica que los endpoints existen
4. Prueba en Postman

### Problema: Notificaciones no funcionan

**Solución:**
1. Verifica que diste permiso
2. Verifica que el navegador soporta notificaciones
3. Verifica que el Service Worker está activo
4. Revisa la consola para errores

### Problema: Emojis no se muestran

**Solución:**
1. Verifica que WordPress usa `utf8mb4`
2. Verifica que los emojis se guardaron correctamente
3. Limpia el caché del navegador
4. Prueba en otro navegador

---

## 13. Comandos Útiles

### Limpiar caché desde DevTools

```javascript
// En Console
caches.keys().then(names => {
    names.forEach(name => {
        caches.delete(name);
    });
});
```

### Desregistrar Service Worker

```javascript
// En Console
navigator.serviceWorker.getRegistrations().then(registrations => {
    registrations.forEach(r => r.unregister());
});
```

### Ver logs del Service Worker

```javascript
// En Console
navigator.serviceWorker.controller.postMessage({type: 'SKIP_WAITING'});
```

---

## Conclusión

Si todas las pruebas pasan, tu PWA Vanilla JS está lista para:
- ✅ Producción
- ✅ El taller
- ✅ Usuarios reales

¡Felicidades! 🎉
