const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

// Función para encontrar el índice
function findArrayIndex(array, text) {
  return array.indexOf(text);
}

// Función para eliminar el elemento
function removeItem(array, text) {
  // 1. Encontrar el índice del elemento
  const index = findArrayIndex(array, text);

  // 2. Comprobar si se encontró
  if (index !== -1) {
    // 3. Usar .splice() para eliminar el elemento (1 elemento en esa posición)
    array.splice(index, 1);
  }

  // 4. Retornar el array modificado
  return array;
}

console.log("\nEjercicio 40 - findArrayIndex ('Han Solo'):", findArrayIndex(mainCharacters, "Han Solo"));
console.log("Ejercicio 40 - findArrayIndex ('Yoda'):", findArrayIndex(mainCharacters, "Yoda"));

// Creamos una copia para no modificar el array original en el primer ejemplo de removeItem
const charactersForRemoval1 = [...mainCharacters];
console.log("Ejercicio 40 - removeItem ('Leia'):", removeItem(charactersForRemoval1, "Leia"));

const charactersForRemoval2 = [...mainCharacters];
console.log("Ejercicio 40 - removeItem ('Anakin'):", removeItem(charactersForRemoval2, "Anakin"));