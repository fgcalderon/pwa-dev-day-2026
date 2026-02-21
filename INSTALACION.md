# 🚀 Guía de Instalación - PWA Menu Digital

## Para Asistentes del Workshop

---

## 📋 Requisitos

- Node.js o PHP instalado
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Conexión a internet (para la primera carga)

---

## 🎯 Opción 1: Servidor PHP (Recomendado para Workshop)

### Paso 1: Descargar el código

```bash
# Opción A: Descargar ZIP
unzip pwa-vanilla-production.zip
cd version-vanilla

# Opción B: Clonar desde Git
git clone https://github.com/tu-usuario/pwa-menu-workshop.git
cd pwa-menu-workshop/version-vanilla
```

### Paso 2: Iniciar servidor PHP

```bash
# Desde la carpeta version-vanilla
php -S localhost:8000
```

### Paso 3: Abrir en navegador

```
http://localhost:8000
```

---

## 🎯 Opción 2: Node.js (http-server)

### Paso 1: Instalar http-server

```bash
npm install -g http-server
```

### Paso 2: Iniciar servidor

```bash
# Desde la carpeta version-vanilla
http-server
```

### Paso 3: Abrir en navegador

```
http://localhost:8080
```

---

## 🎯 Opción 3: Python

### Paso 1: Iniciar servidor

```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

### Paso 2: Abrir en navegador

```
http://localhost:8000
```

---

## ✅ Verificación

Cuando abras la PWA, deberías ver:

1. **Navbar** con:
   - Logo 🌮 Menu Digital
   - Badge de estado (Online/Offline)
   - Botón 🔔 Notificaciones
   - Botón 🔄 Sincronizar

2. **Título** con fondo oscuro:
   - "Menú de Restaurante" en blanco
   - "Explora nuestros deliciosos platos mexicanos" en gris

3. **Categorías** con emojis:
   - 🍽️ Todos
   - 🌮 Tacos
   - 🍲 Antojitos
   - 🍰 Postres
   - 🥤 Bebidas
   - 🍲 Enchiladas

4. **Grid de platos** con:
   - Imágenes
   - Nombre del plato
   - Descripción
   - Precio
   - Nivel de picante
   - Badge de vegetariano

---

## 🧪 Pruebas Iniciales

### 1. Verificar Service Worker

```javascript
// En DevTools Console
navigator.serviceWorker.getRegistrations().then(regs => {
    console.log('Service Workers:', regs)
})
```

Debería mostrar:
```
ServiceWorkerRegistration {
    scope: "http://localhost:8000/"
}
```

### 2. Verificar Caché

```javascript
// En DevTools Console
caches.keys().then(names => console.log('Cachés:', names))
```

Debería mostrar:
```
["pwa-menu-v1", "api-cache-v1", "image-cache-v1"]
```

### 3. Verificar API

```javascript
// En DevTools Console
fetch('http://localhost:8000/wp-json/api/v1/menu/categories')
    .then(r => r.json())
    .then(d => console.log('Categorías:', d))
```

---

## 🔧 Configuración

### Cambiar URL de API

Si tu WordPress está en otro servidor, edita `js/config.js`:

```javascript
function getApiBaseUrl() {
    const hostname = window.location.hostname;
    const protocol = window.location.protocol;
    
    if (isLocalEnvironment()) {
        // Cambiar aquí si tu API está en otro puerto
        return `${protocol}//localhost:3000/wp-json/api/v1`;
    } else {
        return `${protocol}//${hostname}/wp-json/api/v1`;
    }
}
```

---

## 📱 Instalar en Móvil

### iOS (Safari)

1. Abre la PWA en Safari
2. Menú (⋯) → "Agregar a pantalla de inicio"
3. ¡Listo! Ya está instalada

### Android (Chrome)

1. Abre la PWA en Chrome
2. Menú (⋮) → "Instalar aplicación"
3. ¡Listo! Ya está instalada

---

## 🐛 Solución de Problemas

### Problema: "Cannot GET /manifest.json"

**Solución:**
- Asegúrate de estar en la carpeta correcta
- Verifica que manifest.json existe
- Recarga la página (Ctrl+Shift+R)

### Problema: Service Worker no se registra

**Solución:**
- Abre DevTools (F12)
- Ve a Application → Service Workers
- Verifica que está "activated and running"
- Si no, recarga con Ctrl+Shift+R

### Problema: API retorna 404

**Solución:**
- Verifica que WordPress está corriendo
- Verifica que los endpoints existen
- Comprueba la URL en `js/config.js`

### Problema: Categorías muestran "undefined"

**Solución:**
- Verifica que WordPress devuelve datos
- Abre DevTools → Network
- Busca la solicitud a `/wp-json/api/v1/menu/categories`
- Verifica que retorna JSON válido

---

## 📊 Información Técnica

### Estructura de Archivos

```
version-vanilla/
├── index.html              # Página principal
├── manifest.json           # Manifest PWA
├── service-worker.js       # Service Worker
├── .htaccess               # Configuración servidor
├── css/
│   └── style.css           # Estilos
├── js/
│   ├── config.js           # Configuración de entorno
│   ├── api.js              # Funciones de API
│   ├── app.js              # Lógica principal
│   ├── sw-register.js      # Registro de SW
│   └── notifications.js    # Notificaciones
├── icons/
│   ├── icon-192.svg        # Icono 192x192
│   └── icon-512.svg        # Icono 512x512
└── public/
    └── (archivos públicos)
```

### Tecnologías

- **HTML5** - Estructura
- **CSS3** - Estilos
- **Vanilla JavaScript** - Lógica
- **Bootstrap 5** - Framework CSS
- **Service Workers** - Offline
- **Web App Manifest** - Instalación
- **Cache API** - Almacenamiento
- **Fetch API** - Solicitudes HTTP

---

## 🎓 Aprendizaje

Este proyecto enseña:

1. **PWA Basics**
   - Service Workers
   - Web App Manifest
   - Cache API

2. **Offline First**
   - Cacheo inteligente
   - Sincronización en segundo plano

3. **Notificaciones**
   - Push notifications
   - Notificaciones en segundo plano

4. **Integración con WordPress**
   - REST API
   - Custom Post Types
   - ACF Fields

---

## 📞 Soporte

Para problemas:

1. Revisar `CHANGELOG.md` - Cambios realizados
2. Revisar `TESTING_OFFLINE_NOTIFICATIONS_SYNC.md` - Pruebas
3. Revisar `DEPLOYMENT_GUIDE.md` - Deployment

---

## ✨ Próximos Pasos

1. ✅ Instalar localmente
2. ✅ Probar en navegador
3. ✅ Probar offline
4. ✅ Instalar en móvil
5. ✅ Probar notificaciones
6. ✅ Subir a producción

---

**¡Listo para empezar el workshop!** 🚀
