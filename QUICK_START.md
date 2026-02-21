# ⚡ Inicio Rápido - PWA Menu Digital

## 🚀 En 5 Minutos

### **Opción 1: Ejecutar Localmente**

```bash
# Navegar a la carpeta
cd version-vanilla

# Opción A: PHP
php -S localhost:8000

# Opción B: Python
python3 -m http.server 8000

# Opción C: Node.js
npx http-server

# Abrir en navegador
http://localhost:8000
```

### **Opción 2: Subir a Servidor**

```bash
# FTP/SFTP
sftp usuario@devday.demo.gt
cd /var/www/devday.demo.gt/public_html
mkdir pwa
put -r version-vanilla/* pwa/

# Abrir en navegador
https://devday.demo.gt/pwa/
```

---

## 🧪 Pruebas Rápidas

### **Prueba 1: Notificaciones**
```javascript
// DevTools Console
testServerNotification()
```

### **Prueba 2: Sincronización**
```javascript
// DevTools Console
testSyncQueue()
```

### **Prueba 3: Offline**
```
DevTools → Network → Offline
Recarga la página
```

---

## ✅ Verificación

| Aspecto | Verificar |
|---------|-----------|
| **Carga** | ✅ Página carga correctamente |
| **Menú** | ✅ Muestra categorías y platos |
| **Offline** | ✅ Funciona sin internet |
| **Notificaciones** | ✅ Muestra toasts |
| **Sincronización** | ✅ Guarda datos offline |

---

## 📱 Instalar en Móvil

1. Abre en navegador móvil
2. Menú → "Instalar" o "Agregar a pantalla de inicio"
3. ¡Listo! Ya es una app

---

## 📚 Documentación

- `DEPLOYMENT_FINAL.md` - Guía completa de deployment
- `TESTING_BACKGROUND_SYNC.md` - Pruebas de sincronización
- `WORDPRESS_NOTIFICATION_ENDPOINT.md` - Notificaciones desde servidor
- `TESTING_NOTIFICATIONS.md` - Pruebas de notificaciones

---

## 🎯 Para el Workshop

**Tiempo:** 10 minutos

1. Abre la PWA
2. Ejecuta `testServerNotification()`
3. Marca offline en DevTools
4. Ejecuta `testSyncQueue()`
5. Desmarca offline
6. Muestra los toasts y sincronización

---

**¡Listo para empezar!** 🚀
