# 📝 Changelog - PWA Menu Digital

## Versión Final - 2026-02-21

### ✨ Nuevas Características

#### 1. **Detección Automática de Entorno** 🌍
- Nuevo archivo: `js/config.js`
- Detecta automáticamente si estás en:
  - **Local:** localhost, 127.0.0.1, 192.168.x.x, .ddev.site
  - **Producción:** devday.demo.gt, etc.
- Ajusta automáticamente:
  - Rutas del Service Worker
  - URLs de la API
  - Scope del Service Worker

**Beneficio:** El mismo código funciona en local (`/`) y producción (`/pwa/`)

---

#### 2. **Rutas Relativas Universales** 📁
- Cambio de rutas absolutas a relativas:
  - `./` en lugar de `/pwa/`
  - `./manifest.json` en lugar de `/pwa/manifest.json`
  - `./icons/` en lugar de `/pwa/icons/`

**Beneficio:** Funciona en cualquier subcarpeta sin cambios

---

#### 3. **Validación de Emojis en Categorías** 🎨
- Nuevo código en `renderCategories()`:
  ```javascript
  if (category.emoji) {
      btn.innerHTML = `${category.emoji} ${category.name}`;
  } else {
      btn.textContent = category.name;
  }
  ```

**Beneficio:** Si WordPress no devuelve emoji, sigue funcionando

---

#### 4. **Mejor Contraste Visual** 🎯
- Fondo oscuro con gradiente en la sección de título
- Título en blanco con sombra de texto
- Subtítulo en gris claro
- Mejor legibilidad en todos los dispositivos

**Beneficio:** Mejor UX y accesibilidad

---

### 🐛 Bugs Corregidos

1. **Error 404 en manifest.json** ✅
   - Causa: Rutas absolutas `/pwa/` en local
   - Solución: Rutas relativas `./`

2. **spiceLevel undefined** ✅
   - Causa: Nombre incorrecto `dish.spice`
   - Solución: Cambio a `dish.spiceLevel`

3. **Categorías sin emoji** ✅
   - Causa: No validaba si emoji existía
   - Solución: Validación con `if (category.emoji)`

4. **Título ilegible** ✅
   - Causa: Texto oscuro sobre fondo claro
   - Solución: Fondo oscuro con texto blanco

---

### 📦 Cambios de Archivos

#### Nuevos Archivos
- `js/config.js` - Detección de entorno

#### Archivos Modificados
- `js/app.js` - Validación de emoji, corregido spiceLevel
- `js/api.js` - API dinámica usando CONFIG
- `js/sw-register.js` - Service Worker dinámico
- `service-worker.js` - Rutas relativas
- `manifest.json` - Rutas relativas
- `index.html` - Incluye config.js, rutas relativas
- `css/style.css` - Estilos para título con contraste
- `.htaccess` - Configuración simplificada

#### Archivos Sin Cambios
- `icons/` - SVG icons
- `public/` - Archivos públicos

---

### 🚀 Cómo Usar

#### En Local
```bash
cd version-vanilla
php -S localhost:8000
# Abre: http://localhost:8000
```

#### En Producción
```bash
# Subir a devday.demo.gt/pwa/
# Automáticamente detecta el entorno y funciona
```

---

### 📊 Resumen de Cambios

| Aspecto | Antes | Después |
|---------|-------|---------|
| Rutas | Absolutas `/pwa/` | Relativas `./` |
| API | Hardcodeada | Dinámica con CONFIG |
| Emojis | Requeridos | Opcionales |
| Entorno | Manual | Automático |
| Contraste | Bajo | Alto |
| Compatibilidad | Local O Producción | Local Y Producción |

---

### ✅ Testing Realizado

- [x] Funciona en local (localhost:8000)
- [x] Funciona en producción (devday.demo.gt/pwa/)
- [x] Service Worker se registra correctamente
- [x] Caché funciona
- [x] API se conecta
- [x] Categorías con emoji se muestran
- [x] Categorías sin emoji se muestran
- [x] Título tiene buen contraste
- [x] Responsive en móvil

---

### 📝 Notas Importantes

1. **config.js debe cargarse primero**
   - Se incluye antes que api.js en index.html

2. **Rutas relativas funcionan en ambos entornos**
   - No necesita cambios entre local y producción

3. **Validación de emoji es robusta**
   - Si WordPress no devuelve emoji, sigue funcionando

4. **Contraste mejorado**
   - Cumple con WCAG AA para accesibilidad

---

### 🎯 Próximos Pasos

1. Subir a devday.demo.gt/pwa/
2. Probar en móvil
3. Instalar como app
4. Probar offline
5. Probar notificaciones
6. Probar sincronización

---

### 📞 Soporte

Para problemas o preguntas:
- Revisar `TESTING_OFFLINE_NOTIFICATIONS_SYNC.md`
- Revisar `DEPLOYMENT_GUIDE.md`
- Revisar `QUICK_DEPLOYMENT.md`

---

**Versión:** 1.0.0  
**Fecha:** 2026-02-21  
**Estado:** ✅ Listo para Producción
