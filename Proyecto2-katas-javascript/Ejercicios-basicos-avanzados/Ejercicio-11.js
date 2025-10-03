const mixedElements = [
  6,
  1,
  "Marvel",
  1,
  "hamburguesa",
  "10",
  "Prometeo",
  8,
  "Hola mundo",
];

function averageWord(list) {
  let sum = 0;
  for (const element of list) {
    if (typeof element === "number") {
      sum += element;
    } else if (typeof element === "string") {
      // Suma la longitud del string
      sum += element.length;
    }
    // No manejamos otros tipos para simplificar el ejercicio
  }
  // El promedio se calcula dividiendo la suma total entre la cantidad de elementos
  return sum / list.length;
}

console.log("\nEjercicio 11 - averageWord:", averageWord(mixedElements));