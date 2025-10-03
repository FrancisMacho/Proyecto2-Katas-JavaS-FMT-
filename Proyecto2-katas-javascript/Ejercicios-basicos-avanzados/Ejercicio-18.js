const placesToTravel_18 = [
  { id: 5, name: "Japan" },
  { id: 11, name: "Venecia" },
  { id: 23, name: "Murcia" },
  { id: 40, name: "Santander" },
  { id: 44, name: "Filipinas" },
  { id: 59, name: "Madagascar" },
];

// Recorremos el array de atrás hacia adelante para evitar problemas con los índices al eliminar
for (let i = placesToTravel_18.length - 1; i >= 0; i--) {
  if (placesToTravel_18[i].id === 11 || placesToTravel_18[i].id === 40) {
    placesToTravel_18.splice(i, 1);
  }
}

console.log("\nEjercicio 18 - Destinos sin id 11 y 40:", placesToTravel_18);