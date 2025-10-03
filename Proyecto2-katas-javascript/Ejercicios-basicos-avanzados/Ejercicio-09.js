const numbersSum = [1, 2, 3, 5, 45, 37, 58];

function sumNumbers(numberList) {
  let sum = 0;
  for (const number of numberList) {
    sum += number;
  }
  return sum;
}

console.log("\nEjercicio 9 - sumNumbers:", sumNumbers(numbersSum)); // Debería devolver 151