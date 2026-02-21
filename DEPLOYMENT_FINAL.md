# 🚀 Guía Final de Deployment - PWA Menu Digital

## 📋 Versión Final - Lista para Producción

Esta es la versión final optimizada para **devday.demo.gt/pwa/**

---

## ✅ Características Incluidas

### **Core PWA**
- ✅ Funciona completamente offline
- ✅ Instalable en móvil como app nativa
- ✅ Rápido y confiable
- ✅ Responsive (móvil, tablet, desktop)

### **Funcionalidades**
- ✅ Menú digital con categorías
- ✅ Búsqueda de platos
- ✅ Notificaciones locales
- ✅ Notificaciones desde servidor
- ✅ Sincronización en segundo plano
- ✅ Caché inteligente
- ✅ Toasts visuales

### **Optimizaciones**
- ✅ Detección automática de entorno (local/producción)
- ✅ API dinámica según entorno
- ✅ Compresión GZIP
- ✅ Caché agresivo para assets
- ✅ Service Worker optimizado

---

## 🚀 Deployment en devday.demo.gt

### **Opción 1: FTP/SFTP (Recomendada)**

```bash
# 1. Conectarse al servidor
sftp usuario@devday.demo.gt

# 2. Navegar a la carpeta web
cd /var/www/devday.demo.gt/public_html

# 3. Crear carpeta pwa
mkdir -p pwa

# 4. Subir archivos
put -r version-vanilla/* pwa/

# 5. Configurar permisos
chmod -R 755 pwa
chmod 644 pwa/*.html
chmod 644 pwa/*.json
chmod 644 pwa/*.js
```

### **Opción 2: Git (Si está disponible)**

```bash
# Clonar repositorio
git clone https://tu-repo.git /var/www/devday.demo.gt/public_html/pwa

# O actualizar
cd /var/www/devday.demo.gt/public_html/pwa
git pull origin main
```

### **Opción 3: cPanel File Manager**

1. Conectarse a cPanel
2. Ir a File Manager
3. Navegar a `public_html`
4. Crear carpeta `pwa`
5. Subir archivos
6. Configurar permisos (755 para carpetas, 644 para archivos)

---

## 📁 Estructura de Archivos

```
devday.demo.gt/
├── wp-admin/
├── wp-content/
├── wp-json/api/v1/          ← API de WordPress
│   ├── /menu/categories
│   ├── /menu/dishes
│   └── /notifications/send
└── pwa/                       ← PWA aquí
    ├── index.html
    ├── manifest.json
    ├── service-worker.js
    ├── .htaccess
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── config.js
    │   ├── api.js
    │   ├── app.js
    │   ├── toast.js
    │   ├── notifications.js
    │   ├── server-notifications.js
    │   ├── sync.js
    │   └── sw-register.js
    └── icons/
        ├── icon-192.svg
        └── icon-512.svg
```

---

## 🔧 Configuración del Servidor

### **Apache (.htaccess)**

El archivo `.htaccess` ya está configurado para:
- ✅ Reescribir rutas a `index.html` (SPA)
- ✅ Caché bajo para Service Worker
- ✅ Caché alto para assets estáticos
- ✅ Compresión GZIP
- ✅ Tipos MIME correctos

### **Nginx (si aplica)**

```nginx
location /pwa/ {
    try_files $uri $uri/ /pwa/index.html;
    
    # Service Worker - sin caché
    location ~ /pwa/service-worker\.js$ {
        add_header Cache-Control "max-age=0, no-cache, no-store, must-revalidate";
        add_header Pragma "no-cache";
    }
    
    # Assets - caché agresivo
    location ~ \.(js|css|svg|png|jpg|jpeg|gif|ico|woff|woff2)$ {
        add_header Cache-Control "max-age=31536000, immutable";
    }
    
    # Manifest
    location ~ manifest\.json$ {
        add_header Cache-Control "max-age=3600";
    }
}
```

---

## ✅ Verificación Post-Deployment

### **1. Verificar que la PWA está accesible**

```bash
curl https://devday.demo.gt/pwa/
```

Debería retornar el HTML de index.html

### **2. Verificar Service Worker**

```bash
curl -I https://devday.demo.gt/pwa/service-worker.js
```

Debería retornar:
```
Cache-Control: max-age=0, no-cache, no-store, must-revalidate
```

### **3. Verificar Manifest**

```bash
curl https://devday.demo.gt/pwa/manifest.json
```

Debería retornar JSON válido

### **4. Verificar en el navegador**

1. Abre https://devday.demo.gt/pwa/
2. Abre DevTools (F12)
3. Ve a Application → Manifest
4. Debería mostrar el manifest.json
5. Ve a Application → Service Workers
6. Debería mostrar el Service Worker registrado

### **5. Verificar API**

En DevTools Console:

```javascript
fetch('https://devday.demo.gt/wp-json/api/v1/menu/categories')
    .then(r => r.json())
    .then(d => console.log('Categorías:', d))
```

Debería retornar las categorías del menú

---

## 🧪 Pruebas Finales

### **Prueba 1: Acceso Online**

1. Abre https://devday.demo.gt/pwa/
2. Verifica que carga correctamente
3. Verifica que muestra las categorías
4. Verifica que muestra los platos

### **Prueba 2: Instalación en Móvil**

1. Abre en navegador móvil
2. Menú → "Instalar" o "Agregar a pantalla de inicio"
3. Verifica que se instala como app

### **Prueba 3: Modo Offline**

1. Abre DevTools (F12)
2. Network → Offline
3. Recarga la página
4. Verifica que funciona offline
5. Verifica que muestra datos en caché

### **Prueba 4: Notificaciones**

En DevTools Console:

```javascript
testServerNotification()
```

Debería mostrar 3 notificaciones

### **Prueba 5: Sincronización**

En DevTools Console:

```javascript
// Marca offline
// Luego ejecuta:
testSyncQueue()
// Desmarca offline
// Debería sincronizar automáticamente
```

---

## 📊 Checklist de Deployment

- [ ] Archivos subidos a `/pwa/`
- [ ] Permisos configurados (755 carpetas, 644 archivos)
- [ ] `.htaccess` presente
- [ ] `manifest.json` accesible
- [ ] `service-worker.js` accesible
- [ ] API de WordPress funcionando
- [ ] HTTPS habilitado
- [ ] Certificado SSL válido
- [ ] PWA se carga en navegador
- [ ] Service Worker registrado
- [ ] Funciona offline
- [ ] Notificaciones funcionan
- [ ] Sincronización funciona

---

## 🔒 Seguridad

### **HTTPS (Obligatorio)**
- ✅ PWA requiere HTTPS
- ✅ Verificar certificado SSL válido
- ✅ Redirigir HTTP → HTTPS

### **CORS**
- ✅ API debe permitir CORS desde devday.demo.gt
- ✅ Verificar headers CORS en respuestas

### **CSP (Content Security Policy)**
- ✅ Configurar CSP headers si es necesario
- ✅ Permitir scripts locales

### **Validación de Datos**
- ✅ Validar datos en el servidor
- ✅ No confiar en datos del cliente

---

## 🚨 Troubleshooting

### **Service Worker no se registra**
- Verificar HTTPS
- Verificar que `service-worker.js` es accesible
- Limpiar caché del navegador

### **API retorna 404**
- Verificar que WordPress está funcionando
- Verificar que los endpoints existen
- Verificar CORS headers

### **PWA no se instala**
- Verificar que `manifest.json` es válido
- Verificar que tiene icono válido
- Verificar que está en HTTPS

### **Offline no funciona**
- Verificar que Service Worker está registrado
- Verificar que assets están en caché
- Limpiar caché del navegador

---

## 📞 Soporte

Para problemas:

1. Verificar logs del servidor
2. Verificar DevTools Console
3. Verificar DevTools Network
4. Verificar DevTools Application

---

## 🎉 ¡Listo para Producción!

La PWA está lista para:
- ✅ Usuarios finales
- ✅ Workshop
- ✅ Demo
- ✅ Producción

---

**Versión:** 1.0.0  
**Fecha:** 2026-02-21  
**Estado:** ✅ Listo para Deployment
