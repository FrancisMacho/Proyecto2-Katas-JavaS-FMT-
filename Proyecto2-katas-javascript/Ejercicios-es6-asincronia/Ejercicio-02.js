// EJERCICIO 2: SPREAD OPERATOR (...)

// 2.1 Dado el siguiente array, crea una copia usando spread operators.
const pointsList = [32, 54, 21, 64, 75, 43];

// Creamos la copia usando el spread operator
const pointsListCopy = [...pointsList];

console.log("2.1 Copia de Array (Spread):", pointsListCopy);
console.log("Original y copia son distintos objetos:", pointsList !== pointsListCopy); // True
console.log('--------------------');


// 2.2 Dado el siguiente objeto, crea una copia usando spread operators.
const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};

// Creamos la copia usando el spread operator
const toyCopy = { ...toy };

console.log("2.2 Copia de Objeto (Spread):", toyCopy);
console.log("Original y copia son distintos objetos:", toy !== toyCopy); // True
console.log('--------------------');


// 2.3 Dado los siguientes arrays, crea un nuevo array juntandolos usando spread operatos.
const pointsLis2 = [54, 87, 99, 65, 32];

// Fusionamos los dos arrays en uno nuevo
const allPoints = [...pointsList, ...pointsLis2];

console.log("2.3 Fusión de Arrays:", allPoints);
console.log('--------------------');


// 2.4 Dado los siguientes objetos. Crea un nuevo objeto fusionando los dos con spread operators.
const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']};

// Fusionamos los dos objetos en uno nuevo. Si hubiera claves duplicadas, toyUpdate sobrescribiría a toy.
const mergedToy = { ...toy, ...toyUpdate };

console.log("2.4 Fusión de Objetos:", mergedToy);
console.log('--------------------');


// 2.5 Dado el siguiente array. Crear una copia de él eliminando la posición 2
// (el valor 'amarillo') pero sin editar el array inicial. De nuevo, usando spread operatos.
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];

// Solución: Usamos slice() para obtener las partes del array que queremos mantener,
// y luego usamos spread para juntarlas en un nuevo array.
// Parte 1: elementos ANTES de la posición 2 (índice 0 y 1)
// Parte 2: elementos DESPUÉS de la posición 2 (índice 3 en adelante)
const colorsWithoutIndex2 = [
    ...colors.slice(0, 2), // 'rojo', 'azul'
    ...colors.slice(3)     // 'verde', 'naranja'
];

console.log("2.5 Array sin la posición 2:", colorsWithoutIndex2); // ['rojo', 'azul', 'verde', 'naranja']
console.log("Array original sin cambios:", colors);
console.log('--------------------');