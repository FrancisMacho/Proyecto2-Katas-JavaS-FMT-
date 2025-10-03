const avengers = [
  "Hulk",
  "Thor",
  "Iron Man",
  "Captain A.",
  "Spiderman",
  "Captain M.",
];

function findLongestWord(stringList) {
  // Inicializamos la palabra más larga con el primer elemento
  let longestWord = stringList[0];

  // Iteramos desde el segundo elemento
  for (let i = 1; i < stringList.length; i++) {
    // Si la palabra actual es más larga que la almacenada, la reemplazamos
    if (stringList[i].length > longestWord.length) {
      longestWord = stringList[i];
    }
  }

  return longestWord;
}

console.log(
  "\nEjercicio 8 - findLongestWord:",
  findLongestWord(avengers)
); // Debería devolver 'Spiderman'