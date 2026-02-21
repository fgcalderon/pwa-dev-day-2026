# PWA Menu Digital - Versión Vanilla JS

## 📋 Descripción

Esta es la **versión simplificada** de la PWA Menu Digital, creada con **HTML, CSS puro y Vanilla JavaScript**. Es perfecta para aprender conceptos fundamentales de PWA sin la complejidad de frameworks como React.

**Ideal para:** Principiantes y desarrolladores que quieren entender PWA desde cero.

## 🎯 Características

- ✅ **HTML Semántico** - Estructura clara y accesible
- ✅ **CSS con Bootstrap 5** - Estilos responsivos predefinidos
- ✅ **Vanilla JavaScript** - Sin dependencias, código fácil de entender
- ✅ **Service Worker** - Cacheo y acceso offline
- ✅ **Web App Manifest** - Instalable como app
- ✅ **Notificaciones Push** - Notificaciones locales y push
- ✅ **Background Sync** - Sincronización en segundo plano
- ✅ **Integración WordPress** - Conecta con REST API

## 📁 Estructura del Proyecto

```
version-vanilla/
├── index.html              # Página principal
├── css/
│   └── style.css           # Estilos personalizados
├── js/
│   ├── app.js              # Lógica principal
│   ├── api.js              # Llamadas a API
│   ├── sw-register.js      # Registro de Service Worker
│   └── notifications.js    # Gestión de notificaciones
├── public/
│   ├── service-worker.js   # Service Worker
│   ├── manifest.json       # Web App Manifest
│   └── icons/
│       ├── icon-192.svg
│       └── icon-512.svg
└── README.md               # Este archivo
```

## 🚀 Inicio Rápido

### 1. Descargar el Proyecto

```bash
# Clonar desde GitHub (si está en un repo)
git clone https://github.com/tu-usuario/pwa-menu-workshop.git
cd pwa-menu-workshop/version-vanilla

# O descargar el ZIP y extraer
```

### 2. Servir Localmente

Necesitas un servidor HTTP local. Aquí hay varias opciones:

**Opción A: Con Python (recomendado)**

```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Opción B: Con Node.js**

```bash
# Instalar http-server globalmente
npm install -g http-server

# Ejecutar
http-server
```

**Opción C: Con VS Code**

1. Instala la extensión "Live Server"
2. Click derecho en `index.html`
3. Selecciona "Open with Live Server"

### 3. Abrir en el Navegador

```
http://localhost:8000
```

## 📚 Archivos Explicados

### `index.html`

Estructura HTML con:
- Navbar con botones de notificaciones y sincronización
- Filtros de categorías
- Grid de platos
- Footer

**Conceptos:** Semántica HTML5, Bootstrap 5, atributos data-*

### `css/style.css`

Estilos personalizados con:
- Variables CSS para colores y espaciado
- Animaciones y transiciones
- Diseño responsivo (mobile-first)
- Accesibilidad

**Conceptos:** CSS3, Custom Properties, Media Queries, Flexbox

### `js/app.js`

Lógica principal con:
- Carga de datos
- Renderizado dinámico del DOM
- Manejo de eventos
- Filtrado de categorías

**Conceptos:** DOM API, Event Listeners, Array Methods, Async/Await

### `js/api.js`

Funciones para obtener datos con:
- Llamadas a WordPress REST API
- Datos simulados como fallback
- Manejo de errores
- Timeout en solicitudes

**Conceptos:** Fetch API, Error Handling, Mock Data

### `js/sw-register.js`

Registro del Service Worker con:
- Detección de soporte
- Registro del SW
- Manejo de actualizaciones
- Funciones de debugging

**Conceptos:** Service Worker API, Lifecycle, Debugging

### `js/notifications.js`

Gestión de notificaciones con:
- Solicitud de permisos
- Notificaciones locales
- Suscripción a push (simulada)
- Manejo de eventos

**Conceptos:** Notification API, Push API, Permisos

### `public/service-worker.js`

Service Worker con:
- Evento INSTALL (cacheo)
- Evento ACTIVATE (limpieza)
- Evento FETCH (estrategias de caché)
- Evento PUSH (notificaciones)
- Evento SYNC (sincronización)

**Conceptos:** Service Worker Lifecycle, Caching Strategies

### `public/manifest.json`

Web App Manifest con:
- Metadatos de la app
- Iconos
- Colores
- Shortcuts

**Conceptos:** Web App Manifest, Instalabilidad

## 🔧 Configuración

### Cambiar URL de la API

En `js/api.js`, busca esta línea:

```javascript
const API_BASE_URL = 'https://devday.ddev.site/wp-json/api/v1';
```

Reemplázala con tu URL de WordPress:

```javascript
const API_BASE_URL = 'https://tu-dominio.com/wp-json/api/v1';
```

### Cambiar Colores

En `css/style.css`, busca las variables CSS:

```css
:root {
    --color-primary: #10b981;      /* Verde principal */
    --color-secondary: #f59e0b;    /* Naranja secundario */
    --color-danger: #ef4444;       /* Rojo para picante */
}
```

Cámbialas a tus colores favoritos.

## 🧪 Probar Funcionalidades

### 1. Verificar Service Worker

1. Abre DevTools (F12)
2. Ve a **Application** → **Service Workers**
3. Deberías ver el Service Worker registrado

### 2. Ver Caché

1. DevTools → **Application** → **Cache Storage**
2. Deberías ver 3 cachés:
   - `pwa-menu-v1`
   - `api-cache-v1`
   - `image-cache-v1`

### 3. Probar Modo Offline

1. DevTools → **Network** → Marca **Offline**
2. Recarga la página
3. La app debería funcionar desde el caché

### 4. Probar Notificaciones

1. Haz clic en el botón "🔔 Notificaciones"
2. Permite las notificaciones
3. Deberías ver una notificación de confirmación

### 5. Instalar como App

1. Haz clic en el icono de instalar en la barra de direcciones
2. O menú ⋮ → Instalar aplicación
3. La app se instalará en tu escritorio

## 📖 Conceptos PWA Explicados

### Service Worker

Un script que se ejecuta en segundo plano. Permite:
- Cacheo de recursos
- Acceso offline
- Notificaciones push
- Sincronización en segundo plano

### Web App Manifest

Archivo JSON que define:
- Nombre y descripción de la app
- Iconos
- Colores
- Cómo se debe mostrar

### Estrategias de Caché

- **Cache First:** Busca en caché primero (assets estáticos)
- **Network First:** Busca en red primero (HTML)
- **Stale-While-Revalidate:** Devuelve caché pero actualiza en segundo plano (API)

### Notificaciones Push

Mensajes que se muestran incluso cuando la app no está abierta.

### Background Sync

Sincroniza datos en segundo plano cuando se recupera la conexión.

## 🐛 Solución de Problemas

### El Service Worker no se registra

- Verifica que estés usando HTTPS o localhost
- Abre DevTools → Console para ver errores
- Verifica que el archivo `public/service-worker.js` existe

### El caché no se crea

- Abre DevTools → Application → Cache Storage
- Si está vacío, recarga la página
- Verifica que no haya errores en la consola

### Las notificaciones no funcionan

- Verifica que hayas permitido las notificaciones
- Abre DevTools → Console para ver errores
- En algunos navegadores, las notificaciones requieren HTTPS

### La API no responde

- Verifica que la URL de la API es correcta
- Verifica que WordPress está corriendo
- Abre DevTools → Network para ver la solicitud

## 📚 Recursos Útiles

- [MDN - Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [MDN - Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)
- [Web.dev - PWA](https://web.dev/progressive-web-apps/)
- [Bootstrap 5 Docs](https://getbootstrap.com/docs/5.0/)
- [WordPress REST API](https://developer.wordpress.org/rest-api/)

## 🎓 Próximos Pasos

1. **Agregar más funcionalidades:**
   - Carrito de compras
   - Favoritos persistentes
   - Búsqueda

2. **Mejorar el diseño:**
   - Temas personalizados
   - Animaciones más complejas
   - Dark mode

3. **Integración avanzada:**
   - Autenticación con WordPress
   - Sistema de pedidos
   - Pagos con Stripe

4. **Migrar a un framework:**
   - React
   - Vue
   - Svelte

## 📝 Notas

- Este proyecto usa datos simulados como fallback si la API no está disponible
- El código está completamente comentado para facilitar el aprendizaje
- Todos los archivos están optimizados para ser pequeños y rápidos
- Compatible con navegadores modernos (Chrome, Firefox, Safari, Edge)

## 📄 Licencia

MIT - Libre para usar en tus proyectos

## 👨‍💻 Autor

Creado para el taller "De WordPress a PWA" - Dev Day 2026

---

**¿Preguntas?** Revisa la documentación en la carpeta raíz del proyecto.
