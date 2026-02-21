/**
 * app.js - Lógica Principal de la Aplicación
 * 
 * Este archivo contiene toda la lógica principal para:
 * - Cargar datos de categorías y platos
 * - Renderizar elementos en el DOM
 * - Manejar eventos de usuario
 * - Actualizar la UI dinámicamente
 * 
 * Flujo de ejecución:
 * 1. Esperar a que el DOM esté listo
 * 2. Cargar categorías
 * 3. Cargar platos
 * 4. Renderizar categorías y platos
 * 5. Agregar event listeners
 */

// ============================================================================
// VARIABLES GLOBALES
// ============================================================================

/**
 * Almacena todas las categorías cargadas
 */
let categories = [];

/**
 * Almacena todos los platos cargados
 */
let allDishes = [];

/**
 * ID de la categoría actualmente seleccionada
 * null = mostrar todos los platos
 */
let selectedCategory = null;

// ============================================================================
// FUNCIONES DE RENDERIZADO
// ============================================================================

/**
 * Renderiza los botones de categorías en el DOM
 * 
 * Crea un botón para cada categoría y lo agrega al contenedor.
 * El primer botón "Todos" muestra todos los platos.
 * 
 * @param {Array} cats - Array de categorías
 */
function renderCategories(cats) {
    const container = document.getElementById('categoriesContainer');
    container.innerHTML = ''; // Limpiar contenedor
    
    // Botón "Todos"
    const allBtn = document.createElement('button');
    allBtn.className = 'category-btn active';
    allBtn.innerHTML = '🍽️ Todos';
    allBtn.onclick = () => selectCategory(null);
    container.appendChild(allBtn);
    
    // Botones de categorías
    cats.forEach(category => {
        const btn = document.createElement('button');
        btn.className = 'category-btn';
        
        // Validar si la categoría tiene emoji
        if (category.emoji) {
            btn.innerHTML = `${category.emoji} ${category.name}`;
        } else {
            btn.textContent = category.name;
        }
        
        btn.dataset.categoryId = category.id;
        btn.onclick = () => selectCategory(category.id);
        container.appendChild(btn);
    });
    
    console.log('[APP] Categorías renderizadas:', cats.length);
}

/**
 * Renderiza los platos en el DOM
 * 
 * Crea una tarjeta para cada plato y la agrega al grid.
 * Si no hay platos, muestra un mensaje vacío.
 * 
 * @param {Array} dishes - Array de platos a renderizar
 */
function renderDishes(dishes) {
    const container = document.getElementById('dishesContainer');
    const emptyMessage = document.getElementById('emptyMessage');
    
    // Limpiar contenedor
    container.innerHTML = '';
    
    // Si no hay platos, mostrar mensaje
    if (dishes.length === 0) {
        emptyMessage.classList.remove('d-none');
        console.log('[APP] No hay platos para mostrar');
        return;
    }
    
    // Ocultar mensaje vacío
    emptyMessage.classList.add('d-none');
    
    // Renderizar cada plato
    dishes.forEach(dish => {
        const col = document.createElement('div');
        col.className = 'col-12 col-sm-6 col-lg-4';
        
        // HTML de la tarjeta
        col.innerHTML = `
            <div class="card dish-card">
                <!-- Imagen del plato -->
                <div style="position: relative;">
                    <img src="${dish.image}" alt="${dish.name}" class="dish-card-image" onerror="this.src='https://via.placeholder.com/400x300?text=${encodeURIComponent(dish.name)}'">
                    
                    <!-- Badge de vegetariano -->
                    ${dish.vegetarian ? '<span class="badge-vegetarian">🌱 Vegetariano</span>' : ''}
                </div>
                
                <!-- Contenido de la tarjeta -->
                <div class="dish-card-body">
                    <h5 class="dish-card-title">${dish.name}</h5>
                    <p class="dish-card-description">${dish.description || 'Delicioso plato mexicano'}</p>
                    
                    <!-- Footer de la tarjeta -->
                    <div class="dish-card-footer">
                        <span class="dish-price">$${dish.price.toFixed(2)}</span>
                        <div class="dish-spice">
                            ${renderSpiceLevel(dish.spiceLevel)}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        container.appendChild(col);
    });
    
    console.log(`[APP] ${dishes.length} platos renderizados`);
}

/**
 * Renderiza el nivel de picante como emojis
 * 
 * Muestra chiles rojos para indicar el nivel de picante.
 * 0 = sin picante, 3 = muy picante
 * 
 * @param {number} level - Nivel de picante (0-3)
 * @returns {string} - HTML con los chiles
 */
function renderSpiceLevel(level) {
    let html = '';
    for (let i = 0; i < 3; i++) {
        const isActive = i < level;
        html += `<span class="spice-level ${isActive ? 'active' : ''}">🌶️</span>`;
    }
    return html;
}

/**
 * Actualiza el título de la categoría
 * 
 * Muestra el nombre de la categoría seleccionada
 * o "Todos los platos" si no hay categoría seleccionada.
 * 
 * @param {number|null} categoryId - ID de la categoría
 */
function updateCategoryTitle(categoryId) {
    const titleElement = document.getElementById('categoryTitle');
    
    if (categoryId === null) {
        titleElement.textContent = 'Todos los platos';
    } else {
        const category = categories.find(c => c.id === categoryId);
        if (category) {
            titleElement.textContent = `${category.name}`;
        }
    }
}

// ============================================================================
// FUNCIONES DE INTERACCIÓN
// ============================================================================

/**
 * Selecciona una categoría y actualiza la vista
 * 
 * Cuando el usuario hace clic en un botón de categoría:
 * 1. Actualiza la variable selectedCategory
 * 2. Actualiza los botones (activo/inactivo)
 * 3. Filtra los platos
 * 4. Renderiza los platos filtrados
 * 5. Actualiza el título
 * 
 * @param {number|null} categoryId - ID de la categoría (null = todos)
 */
function selectCategory(categoryId) {
    console.log(`[APP] Seleccionando categoría: ${categoryId || 'Todos'}`);
    
    // Actualizar variable global
    selectedCategory = categoryId;
    
    // Actualizar botones
    document.querySelectorAll('.category-btn').forEach(btn => {
        const btnCategoryId = btn.dataset.categoryId ? parseInt(btn.dataset.categoryId) : null;
        
        if (btnCategoryId === categoryId) {
            btn.classList.add('active');
        } else if (categoryId === null && !btn.dataset.categoryId) {
            // Botón "Todos"
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Filtrar platos
    let dishesToShow;
    if (categoryId === null) {
        dishesToShow = allDishes;
    } else {
        dishesToShow = allDishes.filter(dish => dish.category === categoryId);
    }
    
    // Renderizar platos
    renderDishes(dishesToShow);
    
    // Actualizar título
    updateCategoryTitle(categoryId);
}

/**
 * Maneja el cambio de estado online/offline
 * 
 * Actualiza el indicador de estado en la navbar
 * cuando la conexión cambia.
 */
function handleOnlineOffline() {
    const statusBadge = document.getElementById('statusBadge');
    const statusIcon = document.getElementById('statusIcon');
    
    if (navigator.onLine) {
        statusBadge.className = 'badge bg-success';
        statusBadge.innerHTML = '<span id="statusIcon">●</span> Online';
    } else {
        statusBadge.className = 'badge bg-warning';
        statusBadge.innerHTML = '<span id="statusIcon">●</span> Offline';
    }
}

// ============================================================================
// FUNCIONES DE INICIALIZACIÓN
// ============================================================================

/**
 * Carga los datos iniciales de la aplicación
 * 
 * 1. Carga categorías
 * 2. Carga platos
 * 3. Renderiza categorías
 * 4. Renderiza platos
 * 5. Agrega event listeners
 */
async function initializeApp() {
    console.log('[APP] Inicializando aplicación...');
    
    try {
        // Mostrar estado de carga
        const container = document.getElementById('dishesContainer');
        container.innerHTML = '<div class="text-center py-5"><div class="spinner-border" role="status"></div></div>';
        
        // Cargar datos
        console.log('[APP] Cargando datos...');
        categories = await getCategories();
        allDishes = await getDishes();
        
        // Renderizar
        console.log('[APP] Renderizando UI...');
        renderCategories(categories);
        renderDishes(allDishes);
        
        // Agregar event listeners
        addEventListeners();
        
        console.log('[APP] Aplicación inicializada correctamente');
    } catch (error) {
        console.error('[APP] Error inicializando aplicación:', error);
        document.getElementById('dishesContainer').innerHTML = `
            <div class="alert alert-danger" role="alert">
                <strong>Error al cargar los datos</strong>
                <p>${error.message}</p>
            </div>
        `;
    }
}

/**
 * Agrega event listeners a los elementos de la página
 * 
 * - Cambios de estado online/offline
 * - Botones de notificaciones y sincronización
 */
function addEventListeners() {
    // Eventos de online/offline
    window.addEventListener('online', handleOnlineOffline);
    window.addEventListener('offline', handleOnlineOffline);
    
    // Botón de notificaciones
    const notificationBtn = document.getElementById('notificationBtn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', async () => {
            try {
                await subscribeToPushNotifications();
                notificationBtn.classList.add('active');
            } catch (error) {
                console.error('[APP] Error con notificaciones:', error);
            }
        });
    }
    
    // Botón de sincronización
    const syncBtn = document.getElementById('syncBtn');
    if (syncBtn) {
        syncBtn.addEventListener('click', async () => {
            try {
                syncBtn.disabled = true;
                syncBtn.innerHTML = '🔄 Sincronizando...';
                
                // Simular sincronización
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                syncBtn.innerHTML = '✓ Sincronizado';
                setTimeout(() => {
                    syncBtn.disabled = false;
                    syncBtn.innerHTML = '🔄 Sincronizar';
                }, 2000);
            } catch (error) {
                console.error('[APP] Error sincronizando:', error);
                syncBtn.disabled = false;
                syncBtn.innerHTML = '🔄 Sincronizar';
            }
        });
    }
    
    console.log('[APP] Event listeners agregados');
}

// ============================================================================
// INICIALIZACIÓN AL CARGAR LA PÁGINA
// ============================================================================

/**
 * Espera a que el DOM esté completamente cargado
 * antes de inicializar la aplicación
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    // Si el DOM ya está cargado
    initializeApp();
}

// Actualizar estado online/offline al cargar
handleOnlineOffline();
