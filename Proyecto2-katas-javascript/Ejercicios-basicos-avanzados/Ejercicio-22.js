const fruits = ["Strawberry", "Banana", "Orange", "Apple"];

const foodSchedule = [
  { name: "Heura", isVegan: true },
  { name: "Salmon", isVegan: false },
  { name: "Tofu", isVegan: true },
  { name: "Burger", isVegan: false },
  { name: "Rice", isVegan: true },
  { name: "Pasta", isVegan: true },
];

let fruitIndex = 0;

for (let i = 0; i < foodSchedule.length; i++) {
  // Si la comida NO es vegana
  if (!foodSchedule[i].isVegan) {
    // Reemplazamos por una fruta
    foodSchedule[i].name = fruits[fruitIndex];
    foodSchedule[i].isVegan = true; // La fruta es vegana
    // Avanzamos al siguiente índice de la fruta, y usamos el operador módulo (%) para reciclar las frutas si se acaban
    fruitIndex = (fruitIndex + 1) % fruits.length;
  }
}

console.log("\nEjercicio 22 - foodSchedule actualizado:", foodSchedule);