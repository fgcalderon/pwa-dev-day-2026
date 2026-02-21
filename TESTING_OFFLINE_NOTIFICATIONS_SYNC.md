# 🧪 Guía de Pruebas: Offline, Notificaciones y Sincronización

## 🚀 Configuración Inicial

### Paso 1: Inicia el servidor PHP
```bash
cd web/pwa
php -S localhost:8000
```

### Paso 2: Abre en el navegador
```
http://localhost:8000
```

### Paso 3: Abre DevTools
```
F12 o Ctrl+Shift+I
```

---

## 1️⃣ PRUEBA: MODO OFFLINE

### Objetivo
Verificar que la PWA funciona sin internet usando el Service Worker y caché.

### Pasos

#### **Paso 1: Verifica que el Service Worker está registrado**

1. Abre DevTools (F12)
2. Ve a: **Application → Service Workers**
3. Deberías ver:
   ```
   ✅ https://localhost:8000/
   Status: activated and running
   ```

#### **Paso 2: Verifica que hay caché**

1. Ve a: **Application → Cache Storage**
2. Deberías ver 3 cachés:
   ```
   ✅ pwa-menu-v1
   ✅ api-cache-v1
   ✅ image-cache-v1
   ```

3. Haz clic en cada caché para ver qué archivos contiene

#### **Paso 3: Activa modo offline**

1. Ve a: **Network**
2. Busca el checkbox **Offline** (arriba a la izquierda)
3. Marca el checkbox ✓

**Resultado esperado:**
- El navegador muestra "Offline" en la barra de estado
- La página sigue funcionando
- El menú sigue visible
- Los platos siguen cargados

#### **Paso 4: Prueba funcionalidades offline**

1. **Recarga la página** (Ctrl+R)
   - ✅ Debería cargar desde caché
   - ✅ Debería mostrar el menú completo

2. **Filtra por categoría**
   - ✅ Debería funcionar

3. **Desplázate por el menú**
   - ✅ Debería funcionar

#### **Paso 5: Desactiva modo offline**

1. Desmarca el checkbox **Offline**
2. Recarga la página
3. Debería conectarse nuevamente

### ✅ Checklist Offline

- [ ] Service Worker registrado
- [ ] 3 cachés creados
- [ ] Modo offline activado
- [ ] Página carga desde caché
- [ ] Menú visible offline
- [ ] Filtros funcionan offline
- [ ] Desplazamiento funciona offline
- [ ] Modo offline desactivado

---

## 2️⃣ PRUEBA: NOTIFICACIONES PUSH

### Objetivo
Verificar que el navegador puede recibir notificaciones push.

### Pasos

#### **Paso 1: Habilita notificaciones**

1. En la PWA, busca el botón **🔔 Notificaciones**
2. Haz clic en él
3. El navegador te pedirá permiso:
   ```
   "localhost quiere enviar notificaciones"
   ```
4. Haz clic en **Permitir**

**Resultado esperado:**
- El botón cambia de color
- Aparece un mensaje en la consola:
  ```
  [APP] Notificaciones habilitadas
  ```

#### **Paso 2: Verifica en DevTools**

1. Ve a: **Application → Manifest**
2. Deberías ver:
   ```
   ✅ Manifest cargado correctamente
   ✅ Permisos: notifications
   ```

#### **Paso 3: Prueba notificación de prueba**

En DevTools → **Application → Service Workers**:

1. Busca el botón **Push** (en la sección del Service Worker)
2. En el campo de texto, escribe:
   ```
   {"title": "Prueba", "body": "Notificación de prueba"}
   ```
3. Haz clic en **Push**

**Resultado esperado:**
- Aparece una notificación en la esquina inferior derecha
- La notificación muestra:
  ```
  Prueba
  Notificación de prueba
  ```

#### **Paso 4: Prueba notificación en segundo plano**

1. Minimiza el navegador o cambia de ventana
2. Vuelve a hacer clic en **Push** en DevTools
3. Debería aparecer una notificación incluso sin el navegador activo

### ✅ Checklist Notificaciones

- [ ] Botón 🔔 Notificaciones visible
- [ ] Permiso de notificaciones solicitado
- [ ] Permiso concedido
- [ ] Mensaje en consola: "Notificaciones habilitadas"
- [ ] Notificación de prueba recibida
- [ ] Notificación muestra título y cuerpo
- [ ] Notificación funciona en segundo plano
- [ ] Puedo hacer clic en la notificación

---

## 3️⃣ PRUEBA: SINCRONIZACIÓN EN SEGUNDO PLANO

### Objetivo
Verificar que los datos se sincronizan cuando vuelve la conexión.

### Pasos

#### **Paso 1: Habilita sincronización**

1. En la PWA, busca el botón **🔄 Sincronizar**
2. Haz clic en él
3. Debería aparecer un mensaje:
   ```
   [APP] Sincronización en segundo plano registrada
   ```

#### **Paso 2: Verifica en DevTools**

1. Ve a: **Application → Service Workers**
2. Busca la sección **Sync** (o **Background Sync**)
3. Deberías ver un tag registrado:
   ```
   test-tag-from-devtools
   ```

#### **Paso 3: Simula sincronización manual**

En DevTools → **Application → Service Workers**:

1. Busca el campo **Sync** (en la sección del Service Worker)
2. Escribe un tag:
   ```
   test-sync-manual
   ```
3. Haz clic en **Sync**

**Resultado esperado:**
- El Service Worker intenta sincronizar
- Aparece un mensaje en la consola:
  ```
  [SW] Sincronización completada: test-sync-manual
  ```

#### **Paso 4: Prueba sincronización offline**

1. Activa modo offline (Network → Offline)
2. Haz clic en **🔄 Sincronizar**
3. Debería registrar la sincronización:
   ```
   [APP] Sincronización en segundo plano registrada
   ```
4. Desactiva modo offline
5. El Service Worker debería sincronizar automáticamente

### ✅ Checklist Sincronización

- [ ] Botón 🔄 Sincronizar visible
- [ ] Mensaje: "Sincronización en segundo plano registrada"
- [ ] Tag visible en DevTools
- [ ] Sincronización manual funciona
- [ ] Mensaje en consola: "Sincronización completada"
- [ ] Sincronización offline se registra
- [ ] Sincronización se ejecuta al conectar
- [ ] Datos se sincronizan correctamente

---

## 🧪 PRUEBA INTEGRADA: Flujo Completo

### Escenario: Usuario sin conexión

1. **Activa modo offline**
   - Network → Offline ✓

2. **Usa la PWA**
   - Filtra por categoría ✓
   - Desplázate por el menú ✓
   - Todo funciona ✓

3. **Intenta sincronizar**
   - Haz clic en 🔄 Sincronizar ✓
   - Se registra pero no se ejecuta (sin conexión) ✓

4. **Desactiva modo offline**
   - Network → Offline (desmarcar) ✓

5. **Sincronización automática**
   - El Service Worker sincroniza ✓
   - Datos se actualizan ✓

---

## 📊 Resultados Esperados

### ✅ Si todo funciona correctamente

```
[APP] Inicializando aplicación...
[APP] Cargando datos...
[APP] Obteniendo categorías...
[SW] Registrando Service Worker...
[SW] Instalando Service Worker...
[SW] Cacheando recursos estáticos
[SW] Caché de API creado
[SW] Caché de imágenes creado
[APP] Categorías obtenidas: 5 categorías
[APP] Obteniendo platos...
[APP] Platos obtenidos: 4 platos
[APP] Renderizando UI...
[APP] Categorías renderizadas
[APP] 4 platos renderizados
[APP] Event listeners agregados
[APP] Aplicación inicializada correctamente
```

### ❌ Si hay problemas

| Problema | Solución |
|----------|----------|
| Service Worker no registra | Recarga con Ctrl+Shift+R |
| Caché no se crea | Verifica permisos del navegador |
| Offline no funciona | Verifica que hay datos en caché |
| Notificaciones no funcionan | Permite permisos en navegador |
| Sincronización no se ejecuta | Verifica que hay conexión |

---

## 🔍 Debugging

### Ver logs del Service Worker

```javascript
// En DevTools Console
navigator.serviceWorker.controller.postMessage({action: 'debug'})
```

### Ver caché almacenado

```javascript
// En DevTools Console
caches.keys().then(names => {
  names.forEach(name => {
    caches.open(name).then(cache => {
      cache.keys().then(requests => {
        console.log(`${name}:`, requests.map(r => r.url))
      })
    })
  })
})
```

### Limpiar caché

```javascript
// En DevTools Console
caches.keys().then(names => {
  names.forEach(name => caches.delete(name))
})
```

---

## 📝 Notas Importantes

- **HTTPS:** En producción, PWA requiere HTTPS. En localhost funciona con HTTP.
- **Permisos:** El navegador pide permiso para notificaciones y acceso a cámara/micrófono.
- **Service Worker:** Solo funciona en HTTPS o localhost.
- **Caché:** Persiste entre sesiones. Usa "Clear site data" para limpiar.

---

## ✅ Checklist Final

- [ ] Modo offline funciona
- [ ] Notificaciones funcionan
- [ ] Sincronización funciona
- [ ] Datos se cargan correctamente
- [ ] UI se renderiza correctamente
- [ ] No hay errores en consola
- [ ] Service Worker está activo
- [ ] Cachés están creados
- [ ] Puedo instalar como app
- [ ] Funciona en móvil

---

¡Listo para probar! 🚀
