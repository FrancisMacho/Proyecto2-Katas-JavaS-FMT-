// EJERCICIO 5: FILTRADO DINÁMICO (.filter() + Eventos)

const streamers = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

// 1. Seleccionar el input que tiene el atributo data-function="toFilterStreamers"
const filterInput = document.querySelector('[data-function="toFilterStreamers"]');

// 2. Definir la función de filtrado
const filterStreamers = (event) => {
    // Obtener el valor del input, convertirlo a minúsculas para una búsqueda insensible a mayúsculas
    const searchText = event.target.value.toLowerCase(); 

    // Usar .filter() para encontrar coincidencias
    const filteredStreamers = streamers.filter(streamer => {
        // Convertir el nombre del streamer a minúsculas
        const streamerNameLower = streamer.name.toLowerCase();
        
        // Comprobar si el nombre del streamer incluye el texto de búsqueda
        return streamerNameLower.includes(searchText);
    });

    // Mostrar el resultado por consola
    console.log(`\nResultados para "${searchText}":`);
    console.log(filteredStreamers);
};

// 3. Añadir el Event Listener al input
// Usamos el evento 'input' para que el filtrado se haga en tiempo real, mientras el usuario escribe.
if (filterInput) {
    filterInput.addEventListener('input', filterStreamers);
    console.log("5. Evento 'input' añadido. Comienza a escribir en el campo de texto del HTML para ver los resultados en la consola.");
} else {
    console.error("No se encontró el input con el atributo data-function='toFilterStreamers'.");
}