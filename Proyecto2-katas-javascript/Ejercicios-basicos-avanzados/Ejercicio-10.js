const numbersAvg = [12, 21, 38, 5, 45, 37, 6];

function average(numberList) {
  // Reutilizamos la función sumNumbers del Ejercicio 9
  let sum = sumNumbers(numberList);
  return sum / numberList.length;
}

console.log("\nEjercicio 10 - average:", average(numbersAvg)); // Debería devolver 23.428...