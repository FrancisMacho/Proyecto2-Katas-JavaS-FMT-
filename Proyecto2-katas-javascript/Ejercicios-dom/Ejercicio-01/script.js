console.log("--- EJERCICIO 1: Selección del DOM ---");

// 1.1 Usa querySelector para mostrar por consola el botón con la clase .showme
// Selecciona el primer elemento que coincida con la clase '.showme'.
const botonShowme = document.querySelector('.showme');
console.log('1.1 Botón .showme:', botonShowme);


// 1.2 Usa querySelector para mostrar por consola el h1 con el id #pillado
// Selecciona el primer elemento que coincida con el ID '#pillado'.
const h1Pillado = document.querySelector('#pillado');
console.log('1.2 H1 #pillado:', h1Pillado);


// 1.3 Usa querySelector para mostrar por consola todos los p
// Se utiliza querySelectorAll para obtener una colección de *todos* los elementos <p>.
const todosP = document.querySelectorAll('p');
console.log('1.3 Todos los <p>:', todosP);


// 1.4 Usa querySelector para mostrar por consola todos los elementos con la clase .pokemon
// Se utiliza querySelectorAll para obtener todos los elementos con la clase '.pokemon'.
const todosPokemon = document.querySelectorAll('.pokemon');
console.log('1.4 Todos los .pokemon:', todosPokemon);


// 1.5 Usa querySelector para mostrar por consola todos los elementos con el atributo data-function="testMe".
// Se utiliza querySelectorAll para obtener todos los elementos que coinciden con el selector de atributo.
const todosTestMe = document.querySelectorAll('[data-function="testMe"]');
console.log('1.5 Todos los [data-function="testMe"]:', todosTestMe);


// 1.6 Usa querySelector para mostrar por consola el 3 personaje con el atributo data-function="testMe".
// Accedemos al tercer elemento (índice 2) de la colección obtenida en el punto 1.5.
if (todosTestMe.length >= 3) {
    console.log('1.6 Tercer [data-function="testMe"] (Rick):', todosTestMe[2]);
} else {
    console.log('1.6 Error: No se encontró el tercer elemento con ese atributo.');
}