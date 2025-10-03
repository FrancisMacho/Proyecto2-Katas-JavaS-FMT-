// EJERCICIO 3: ARRAY METHOD .MAP()

// 3.1 Dado el siguiente array, devuelve un array con sus nombres utilizando .map().
const users31 = [
	{id: 1, name: 'Abel'},
	{id:2, name: 'Julia'},
	{id:3, name: 'Pedro'},
	{id:4, name: 'Amanda'}
];

const userNames = users31.map(user => user.name);

console.log("3.1 Array de Nombres (map):", userNames);
console.log('--------------------');


// 3.2 Dado el siguiente array, devuelve una lista que contenga los valores
// de la propiedad .name y cambia el nombre a 'Anacleto' en caso de que
// empiece por 'A'.
const users32 = [
	{id: 1, name: 'Abel'},
	{id:2, name: 'Julia'},
	{id:3, name: 'Pedro'},
	{id:4, name: 'Amanda'}
];

const transformedNames = users32.map(user => {
    // Verificamos si el nombre empieza por 'A'
    if (user.name.startsWith('A')) {
        return 'Anacleto';
    }
    // Si no empieza por 'A', devolvemos el nombre original
    return user.name;
});

console.log("3.2 Nombres transformados (Anacleto):", transformedNames);
console.log('--------------------');


// 3.3 Dado el siguiente array, devuelve una lista que contenga los valores
// de la propiedad .name y añade al valor de .name el string ' (Visitado)'
// cuando el valor de la propiedad isVisited = true.
const cities = [
	{isVisited:true, name: 'Tokyo'},
	{isVisited:false, name: 'Madagascar'},
	{isVisited:true, name: 'Amsterdam'},
	{isVisited:false, name: 'Seul'}
];

const cityStatuses = cities.map(city => {
    // Verificamos la propiedad isVisited
    if (city.isVisited) {
        // Si es true, devolvemos el nombre con el sufijo
        return `${city.name} (Visitado)`;
    }
    // Si es false, devolvemos solo el nombre
    return city.name;
});

console.log("3.3 Ciudades y estado de visita:", cityStatuses);
console.log('--------------------');