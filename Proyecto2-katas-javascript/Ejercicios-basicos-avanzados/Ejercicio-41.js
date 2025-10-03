function rollDice(faces) {
  // Math.random() genera un número entre 0 (incluido) y 1 (excluido)
  // Math.random() * faces genera un número entre 0 y faces (excluido)
  // Math.floor(...) lo convierte a entero, dándonos un rango de 0 a faces-1
  // + 1 lo desplaza para obtener un rango de 1 a faces
  return Math.floor(Math.random() * faces) + 1;
}

console.log("\nEjercicio 41 - Tirada de dado de 6 caras:", rollDice(6));
console.log("Ejercicio 41 - Tirada de dado de 20 caras:", rollDice(20));