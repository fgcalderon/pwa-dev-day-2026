/**
 * api.js - Módulo de API
 * 
 * Este archivo contiene todas las funciones para obtener datos
 * desde la API de WordPress o desde datos simulados.
 * 
 * Funciones principales:
 * - getCategories()      -> Obtiene todas las categorías
 * - getDishes()          -> Obtiene todos los platos
 * - getDishesByCategory()-> Obtiene platos de una categoría
 * - updateFavorite()     -> Actualiza el estado de favorito
 */

// ============================================================================
// CONFIGURACIÓN
// ============================================================================

/**
 * URL base de la API de WordPress
 * Se detecta automáticamente según el entorno (local o producción)
 * Ver js/config.js para más detalles
 */
const API_BASE_URL = typeof CONFIG !== 'undefined' ? CONFIG.apiBaseUrl : 'https://devday.demo.gt/wp-json/api/v1';

/**
 * Timeout para las solicitudes (en milisegundos)
 */
const FETCH_TIMEOUT = 5000;

// ============================================================================
// DATOS SIMULADOS (Fallback)
// ============================================================================

/**
 * Datos simulados de categorías
 * Se usan si la API no está disponible
 */
const mockCategories = [
    { id: 1, name: 'Antojitos', emoji: '🌮' },
    { id: 2, name: 'Tacos', emoji: '🌯' },
    { id: 3, name: 'Enchiladas', emoji: '🍲' },
    { id: 4, name: 'Bebidas', emoji: '🥤' },
    { id: 5, name: 'Postres', emoji: '🍰' },
];

/**
 * Datos simulados de platos
 * Se usan si la API no está disponible
 */
const mockDishes = [
    // Antojitos (ID: 1)
    {
        id: 1,
        name: 'Guacamole y Totopos',
        category: 1,
        price: 8.99,
        spice: 1,
        vegetarian: true,
        image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64b11?w=400&h=300&fit=crop',
        description: 'Guacamole fresco hecho al momento con totopos crujientes'
    },
    {
        id: 2,
        name: 'Ceviche Mexicano',
        category: 1,
        price: 12.99,
        spice: 2,
        vegetarian: false,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
        description: 'Pescado fresco marinado en limón con cilantro y cebolla'
    },
    {
        id: 3,
        name: 'Chiles Rellenos de Queso',
        category: 1,
        price: 10.99,
        spice: 2,
        vegetarian: true,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
        description: 'Chiles poblanos rellenos de queso Oaxaca con salsa roja'
    },
    
    // Tacos (ID: 2)
    {
        id: 4,
        name: 'Tacos al Pastor',
        category: 2,
        price: 9.99,
        spice: 2,
        vegetarian: false,
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
        description: 'Carne marinada en achiote con piña y cebolla'
    },
    {
        id: 5,
        name: 'Tacos de Barbacoa',
        category: 2,
        price: 10.99,
        spice: 1,
        vegetarian: false,
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
        description: 'Carne de res cocida lentamente con especias tradicionales'
    },
    {
        id: 6,
        name: 'Tacos de Nopales',
        category: 2,
        price: 8.99,
        spice: 1,
        vegetarian: true,
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
        description: 'Nopales frescos a la parrilla con queso y cilantro'
    },
    
    // Enchiladas (ID: 3)
    {
        id: 7,
        name: 'Enchiladas Verdes',
        category: 3,
        price: 11.99,
        spice: 2,
        vegetarian: false,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
        description: 'Enchiladas con salsa verde, pollo y crema'
    },
    {
        id: 8,
        name: 'Enchiladas Rojas',
        category: 3,
        price: 11.99,
        spice: 3,
        vegetarian: false,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
        description: 'Enchiladas con salsa roja picante, carne y queso'
    },
    {
        id: 9,
        name: 'Enchiladas de Mole',
        category: 3,
        price: 13.99,
        spice: 2,
        vegetarian: false,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
        description: 'Enchiladas con salsa de mole negro, pollo y almendras'
    },
    
    // Bebidas (ID: 4)
    {
        id: 10,
        name: 'Agua Fresca de Jamaica',
        category: 4,
        price: 2.99,
        spice: 0,
        vegetarian: true,
        image: 'https://images.unsplash.com/photo-1590080876-4a9e4c0a4b6f?w=400&h=300&fit=crop',
        description: 'Bebida refrescante de flores de jamaica con azúcar'
    },
    {
        id: 11,
        name: 'Horchata',
        category: 4,
        price: 3.99,
        spice: 0,
        vegetarian: true,
        image: 'https://images.unsplash.com/photo-1590080876-4a9e4c0a4b6f?w=400&h=300&fit=crop',
        description: 'Bebida tradicional de arroz, leche y canela'
    },
    {
        id: 12,
        name: 'Margarita Mexicana',
        category: 4,
        price: 7.99,
        spice: 0,
        vegetarian: true,
        image: 'https://images.unsplash.com/photo-1590080876-4a9e4c0a4b6f?w=400&h=300&fit=crop',
        description: 'Cóctel clásico con tequila, triple sec y limón'
    },
    
    // Postres (ID: 5)
    {
        id: 13,
        name: 'Flan Mexicano',
        category: 5,
        price: 4.99,
        spice: 0,
        vegetarian: true,
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop',
        description: 'Flan tradicional con caramelo y vainilla'
    },
    {
        id: 14,
        name: 'Churros con Chocolate',
        category: 5,
        price: 5.99,
        spice: 0,
        vegetarian: true,
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop',
        description: 'Churros crujientes para dipping en chocolate caliente'
    },
    {
        id: 15,
        name: 'Pastel de Tres Leches',
        category: 5,
        price: 6.99,
        spice: 0,
        vegetarian: true,
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop',
        description: 'Pastel esponjoso bañado en tres tipos de leche'
    },
];

// ============================================================================
// FUNCIONES AUXILIARES
// ============================================================================

/**
 * Función auxiliar para hacer fetch con timeout
 * 
 * @param {string} url - URL a solicitar
 * @param {object} options - Opciones de fetch
 * @returns {Promise<Response>} - Respuesta de la solicitud
 */
async function fetchWithTimeout(url, options = {}) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT);
    
    try {
        const response = await fetch(url, {
            ...options,
            signal: controller.signal
        });
        clearTimeout(timeout);
        return response;
    } catch (error) {
        clearTimeout(timeout);
        throw error;
    }
}

// ============================================================================
// FUNCIONES PÚBLICAS
// ============================================================================

/**
 * Obtiene todas las categorías de platos
 * 
 * Intenta obtener de la API de WordPress.
 * Si falla, devuelve datos simulados.
 * 
 * @returns {Promise<Array>} - Array de categorías
 * 
 * Ejemplo:
 * const categories = await getCategories();
 * console.log(categories);
 * // [
 * //   { id: 1, name: 'Antojitos', emoji: '🌮' },
 * //   { id: 2, name: 'Tacos', emoji: '🌯' },
 * //   ...
 * // ]
 */
async function getCategories() {
    try {
        console.log('[API] Obteniendo categorías...');
        const response = await fetchWithTimeout(`${API_BASE_URL}/menu/categories`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('[API] Categorías obtenidas:', data);
        return data;
    } catch (error) {
        console.warn('[API] Error obteniendo categorías, usando datos simulados:', error);
        // Simular un pequeño delay para que se vea más realista
        await new Promise(resolve => setTimeout(resolve, 300));
        return mockCategories;
    }
}

/**
 * Obtiene todos los platos
 * 
 * Intenta obtener de la API de WordPress.
 * Si falla, devuelve datos simulados.
 * 
 * @returns {Promise<Array>} - Array de platos
 * 
 * Ejemplo:
 * const dishes = await getDishes();
 * console.log(dishes[0]);
 * // {
 * //   id: 1,
 * //   name: 'Guacamole y Totopos',
 * //   category: 1,
 * //   price: 8.99,
 * //   ...
 * // }
 */
async function getDishes() {
    try {
        console.log('[API] Obteniendo platos...');
        const response = await fetchWithTimeout(`${API_BASE_URL}/menu/dishes`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('[API] Platos obtenidos:', data);
        return data;
    } catch (error) {
        console.warn('[API] Error obteniendo platos, usando datos simulados:', error);
        // Simular un pequeño delay
        await new Promise(resolve => setTimeout(resolve, 300));
        return mockDishes;
    }
}

/**
 * Obtiene platos de una categoría específica
 * 
 * Intenta obtener de la API de WordPress.
 * Si falla, filtra los datos simulados.
 * 
 * @param {number} categoryId - ID de la categoría
 * @returns {Promise<Array>} - Array de platos de la categoría
 * 
 * Ejemplo:
 * const tacos = await getDishesByCategory(2);
 * console.log(tacos);
 * // [
 * //   { id: 4, name: 'Tacos al Pastor', category: 2, ... },
 * //   { id: 5, name: 'Tacos de Barbacoa', category: 2, ... },
 * //   ...
 * // ]
 */
async function getDishesByCategory(categoryId) {
    try {
        console.log(`[API] Obteniendo platos de categoría ${categoryId}...`);
        const response = await fetchWithTimeout(
            `${API_BASE_URL}/menu/dishes?category=${categoryId}`
        );
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log(`[API] Platos de categoría ${categoryId} obtenidos:`, data);
        return data;
    } catch (error) {
        console.warn(
            `[API] Error obteniendo platos de categoría ${categoryId}, usando datos simulados:`,
            error
        );
        // Simular un pequeño delay
        await new Promise(resolve => setTimeout(resolve, 300));
        return mockDishes.filter(dish => dish.category === categoryId);
    }
}

/**
 * Actualiza el estado de favorito de un plato
 * 
 * Envía una solicitud POST a la API para actualizar el favorito.
 * Si falla, solo muestra un mensaje en consola.
 * 
 * @param {number} dishId - ID del plato
 * @param {boolean} isFavorite - Si es favorito o no
 * @returns {Promise<object>} - Respuesta del servidor
 * 
 * Ejemplo:
 * await updateFavorite(1, true);
 * console.log('Plato marcado como favorito');
 */
async function updateFavorite(dishId, isFavorite) {
    try {
        console.log(`[API] Actualizando favorito del plato ${dishId}...`);
        const response = await fetchWithTimeout(
            `${API_BASE_URL}/menu/favorites`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    dish_id: dishId,
                    favorite: isFavorite,
                })
            }
        );
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log(`[API] Favorito actualizado:`, data);
        return data;
    } catch (error) {
        console.warn(`[API] Error actualizando favorito:`, error);
        // En desarrollo, solo mostramos un warning
        return { success: false, message: 'No se pudo actualizar el favorito' };
    }
}

// ============================================================================
// EXPORTAR FUNCIONES
// ============================================================================

// Las funciones están disponibles globalmente en el navegador
// porque estamos usando Vanilla JS sin módulos
