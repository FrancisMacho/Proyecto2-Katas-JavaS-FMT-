const products = [
  "Camiseta de Metallica",
  "Pantalón vaquero",
  "Gorra de beisbol",
  "Camiseta de Basket",
  "Cinturón de Orión",
  "AC/DC Camiseta",
];

console.log("\nEjercicio 15 - Productos con 'Camiseta':");
for (const product of products) {
  if (product.includes("Camiseta")) {
    console.log(product);
  }
}