const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

function swap(array, index1, index2) {
  // Comprobación básica de límites
  if (
    index1 < 0 ||
    index1 >= array.length ||
    index2 < 0 ||
    index2 >= array.length
  ) {
    console.error("Índices fuera de rango.");
    return array;
  }

  // Usamos la sintaxis de desestructuración de arrays para el intercambio:
  // [elemento1, elemento2] = [elemento2, elemento1];
  [array[index1], array[index2]] = [array[index2], array[index1]];

  return array;
}

// Creamos una copia para el ejemplo
const fantasticFour_swapped = [...fantasticFour];

console.log("\nEjercicio 42 - Array original:", fantasticFour_swapped);
console.log(
  "Ejercicio 42 - Array después de swap(0, 3) (Antorcha <-> Cosa):",
  swap(fantasticFour_swapped, 0, 3)
);

// Creamos otra copia para otro ejemplo
const fantasticFour_swapped2 = [...fantasticFour];
console.log(
  "Ejercicio 42 - Array después de swap(1, 2) (Mr. Fantástico <-> Mujer Invisible):",
  swap(fantasticFour_swapped2, 1, 2)
);