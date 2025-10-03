// EJERCICIO 4: ARRAY METHOD .FILTER()

// Datos base para 4.1 y 4.2
const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];

// 4.1 Dado el siguiente array, utiliza .filter() para generar un nuevo array
// con los valores que sean mayor que 18
const majorAges = ages.filter(age => age > 18);

console.log("4.1 Edades mayores de 18:", majorAges);
console.log('--------------------');


// 4.2 Dado el siguiente array, utiliza .filter() para generar un nuevo array
// con los valores que sean par.
const evenAges = ages.filter(age => age % 2 === 0);

console.log("4.2 Edades pares:", evenAges);
console.log('--------------------');


// Datos base para 4.3, 4.4 y 4.5
const streamers = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

// 4.3 Dado el siguiente array, utiliza .filter() para generar un nuevo array
// con los streamers que tengan el gameMorePlayed = 'League of Legends'.
const lolStreamers = streamers.filter(streamer => streamer.gameMorePlayed === 'League of Legends');

console.log("4.3 Streamers de League of Legends:", lolStreamers);
console.log('--------------------');


// 4.4 Dado el siguiente array, utiliza .filter() para generar un nuevo array
// con los streamers que incluyan el caracter 'u' en su propiedad .name.
const streamersWithU = streamers.filter(streamer => streamer.name.includes('u'));

console.log("4.4 Streamers con 'u' en el nombre:", streamersWithU);
console.log('--------------------');


// 4.5 utiliza .filter() para generar un nuevo array con los streamers que incluyan
// el caracter 'Legends' en su propiedad .gameMorePlayed.
// Además, pon el valor de la propiedad .gameMorePlayed a MAYUSCULAS cuando .age sea mayor que 35.

// Paso 1: Filtrar solo los que juegan 'Legends'
const legendsStreamers = streamers.filter(streamer => streamer.gameMorePlayed.includes('Legends'));

// Paso 2: Usar .map() sobre el resultado filtrado para transformar el objeto (MAYÚSCULAS)
const legendsStreamersTransformed = legendsStreamers.map(streamer => {
    // Usamos el spread operator para crear una copia del objeto original (inmutabilidad)
    const newStreamer = { ...streamer }; 
    
    // Verificamos la edad y transformamos el juego si aplica
    if (newStreamer.age > 35) {
        newStreamer.gameMorePlayed = newStreamer.gameMorePlayed.toUpperCase();
    }
    
    return newStreamer;
});

console.log("4.5 Streamers de 'Legends' y Transformación de MAYÚSCULAS:");
console.log(legendsStreamersTransformed);
console.log('--------------------');