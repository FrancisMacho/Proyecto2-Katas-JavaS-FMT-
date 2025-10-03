const alien = {
  name: "Xenomorph",
  species: "Xenomorph XX121",
  origin: "Unknown",
  weight: 180,
};

console.log("\nEjercicio 17 - Propiedades del alien con for...in:");
for (const key in alien) {
  console.log(`La propiedad ${key} tiene cómo valor: ${alien[key]}`);
}