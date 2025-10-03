// EJERCICIO 1: DESTRUCTURING

// 1.1 En base al siguiente javascript, crea variables en base a las propiedades
// del objeto usando object destructuring e imprimelas por consola.
const game = {title: 'The Last of Us 2', gender: ['action', 'zombie', 'survival'], year: 2020};

// Destructuring del objeto
const { title, gender, year } = game;

console.log("1.1 Destructuring de Objeto:");
console.log(`Título: ${title}, Género: ${gender}, Año: ${year}`);
console.log('--------------------');


// 1.2 En base al siguiente javascript, usa destructuring para crear 3 variables
// llamadas fruit1, fruit2 y fruit3, con los valores del array.
const fruits = ['Banana', 'Strawberry', 'Orange'];

// Destructuring del array por posición
const [fruit1, fruit2, fruit3] = fruits;

console.log("1.2 Destructuring de Array:");
console.log(`Fruta 1: ${fruit1}, Fruta 2: ${fruit2}, Fruta 3: ${fruit3}`);
console.log('--------------------');


// 1.3 En base al siguiente javascript, usa destructuring para crear 2
// variables igualandolo a la función e imprimiendolo por consola.
const animalFunction = () => {
    return {name: 'Bengal Tiger', race: 'Tiger'} 
};

// Ejecutamos la función y desestructuramos el objeto devuelto.
const { name, race } = animalFunction();

console.log("1.3 Destructuring de Función:");
console.log(`Nombre: ${name}, Raza: ${race}`);
console.log('--------------------');


// 1.4 En base al siguiente javascript, usa destructuring para crear las
// variables name y itv con sus respectivos valores. Posteriormente crea
// 3 variables usando igualmente el destructuring para cada uno de los años.
const car = {name: 'Mazda 6', itv: [2015, 2011, 2020] };

// Paso 1: Destructuring del objeto (renombramos 'name' a 'carName' para evitar conflicto si ya existiera una 'name')
const { name: carName, itv } = car; 

// Paso 2: Destructuring del array 'itv'
const [ year1, year2, year3 ] = itv;

console.log("1.4 Destructuring Anidado:");
console.log(`Nombre del coche: ${carName}, Array de ITVs: ${itv}`);
console.log(`Años de ITV: Año 1 (${year1}), Año 2 (${year2}), Año 3 (${year3})`);
console.log('--------------------');