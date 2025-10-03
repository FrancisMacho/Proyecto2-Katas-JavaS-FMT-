// EJERCICIO 9: ASINCRONÍA - POKÉMON ALEATORIO


const POKEMONS_IN_GEN1 = 151; // Límite superior inclusivo

/**
 * Genera un número entero aleatorio dentro del rango de la 1ª Generación (1 a 151).
 * @returns {number} ID aleatorio del Pokémon.
 */
function getRandomPokemonId() {
    // Math.random() * (max - min + 1) + min
    return Math.floor(Math.random() * POKEMONS_IN_GEN1) + 1;
}

/**
 * 1. Construye la URL y obtiene los datos del Pokémon.
 * @param {number} id - El ID del Pokémon a buscar.
 * @returns {Object|null} Objeto de datos del Pokémon.
 */
async function fetchRandomPokemon(id) {
    const API_URL = `https://pokeapi.co/api/v2/pokemon/${id}`;
    
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error(`Error al obtener el Pokémon ID ${id}:`, error);
        return null;
    }
}

/**
 * 2. Muestra la imagen y el nombre del Pokémon en el DOM.
 * @param {Object} data - Los datos del Pokémon.
 */
function displayPokemon(data) {
    const imgElement = document.querySelector('.random-image');
    const h1Element = document.querySelector('h1');

    if (!imgElement || !data) {
        console.error("No se encontró el elemento de imagen o los datos son inválidos.");
        return;
    }

    // Hay muchas imágenes, elegimos una de las frontales por defecto:
    const imageUrl = data.sprites.front_default; 
    
    // Opciones alternativas populares:
    // const shinyUrl = data.sprites.front_shiny;
    // const officialArtwork = data.sprites.other['official-artwork'].front_default;

    const pokemonName = data.name.charAt(0).toUpperCase() + data.name.slice(1);
    
    imgElement.src = imageUrl || ''; // Usa la URL o una cadena vacía si es null
    imgElement.alt = `${pokemonName} sprite`;
    
    h1Element.textContent = `${pokemonName} (#${data.id})`;
    console.log(`¡Mostrando a ${pokemonName} (ID: ${data.id})!`);
}

/**
 * Función principal para inicializar la carga del Pokémon.
 */
async function init() {
    // Obtener el ID aleatorio
    const randomId = getRandomPokemonId();
    
    // Obtener los datos del Pokémon
    const pokemonData = await fetchRandomPokemon(randomId);

    // Si la obtención fue exitosa, mostrar el Pokémon
    if (pokemonData) {
        displayPokemon(pokemonData);
    } else {
        document.querySelector('h1').textContent = "Error al cargar Pokémon. Inténtalo de nuevo.";
    }
}

// Ejecutar la función al cargar el script
init();