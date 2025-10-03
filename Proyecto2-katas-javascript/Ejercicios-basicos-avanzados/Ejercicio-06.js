console.log("\nEjercicio 6 - Bucles For:");

// 1.1 Crea un bucle for que vaya desde 0 a 9
console.log("6.1 Bucle 0 a 9:");
for (let i = 0; i < 10; i++) {
  console.log(i);
}

// 1.2 Crea un bucle for que vaya desde 0 a 9 y muestra el valor de i solo cuando el resto del numero dividido entre 2 sea 0.
console.log("6.2 Bucle solo pares:");
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// 1.3 Crea un bucle para conseguir dormir contando ovejas.
console.log("6.3 Contando ovejas:");
for (let i = 1; i <= 10; i++) {
  if (i === 10) {
    console.log("¡Dormido! 😴");
  } else {
    console.log(`Intentando dormir 🐑 (Oveja ${i})`);
  }
}