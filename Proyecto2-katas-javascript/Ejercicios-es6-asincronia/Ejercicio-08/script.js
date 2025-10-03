// EJERCICIO 8: ASINCRONÍA Y DOM - GOT API

const API_URL = 'https://thronesapi.com/api/v2/Characters';

// Variables globales para los elementos del DOM
const selectElement = document.getElementById('character-list');
const imageElement = document.querySelector('.character-image');
let allCharacters = []; // Almacenará todos los datos para evitar re-fetch

/**
 * 1. Obtiene los datos de la API.
 * @returns {Array} Lista de personajes.
 */
async function fetchCharacters() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error al obtener los personajes:", error);
        selectElement.innerHTML = `<option value="">Error al cargar la lista</option>`;
        return [];
    }
}

/**
 * 2. Rellena el select con los nombres de los personajes.
 * @param {Array} characters - La lista de objetos personaje.
 */
function populateSelect(characters) {
    // Limpiamos el select y añadimos una opción por defecto
    selectElement.innerHTML = '';
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = '--- Selecciona un personaje ---';
    selectElement.appendChild(defaultOption);

    // Creamos las opciones a partir de los datos
    characters.forEach(character => {
        const option = document.createElement('option');
        option.value = character.imageUrl; // Usamos la URL de la imagen como valor de la opción
        option.textContent = character.fullName; // Mostramos el nombre completo
        selectElement.appendChild(option);
    });
}

/**
 * 3. Escucha el evento 'change' del select y actualiza la imagen.
 * @param {Event} event - El objeto evento.
 */
function handleCharacterSelection(event) {
    const imageUrl = event.target.value;
    
    // Verificamos si se seleccionó una opción válida (no la opción por defecto)
    if (imageUrl) {
        imageElement.src = imageUrl;
        // Opcional: actualizar el alt con el nombre seleccionado para accesibilidad
        const selectedOption = event.target.options[event.target.selectedIndex];
        imageElement.alt = selectedOption.textContent;
    } else {
         // Si se selecciona la opción por defecto, borramos la imagen
        imageElement.src = 'https://picsum.photos/300/400?random=0'; 
        imageElement.alt = 'Selecciona un personaje para ver su imagen';
    }
}

/**
 * Función principal que orquesta todo.
 */
async function init() {
    console.log("Iniciando carga de datos de GOT...");
    
    // 1. Obtener y almacenar los datos
    allCharacters = await fetchCharacters();
    
    if (allCharacters.length > 0) {
        // 2. Rellenar el Select
        populateSelect(allCharacters);

        // 3. Añadir el Event Listener
        selectElement.addEventListener('change', handleCharacterSelection);
        
        console.log("Carga completa. ¡Listo para seleccionar!");
    }
}

// Ejecutar la función de inicialización
init();