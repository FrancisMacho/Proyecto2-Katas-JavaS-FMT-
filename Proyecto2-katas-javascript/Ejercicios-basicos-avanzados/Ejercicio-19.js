const toys_19 = [
  { id: 5, name: "Transformers" },
  { id: 11, name: "LEGO" },
  { id: 23, name: "Hot Wheels" },
  { id: 40, name: "Rascador de gato" },
  { id: 40, name: "FurReal Friends gato interactivo" },
  { id: 60, name: "Nerf Blaster" },
  { id: 71, name: "Sylvanian Families - Familia gato" },
];

const cleanToys = [];

for (const toy of toys_19) {
  // Si el nombre NO incluye la palabra "gato", lo añadimos al nuevo array
  if (!toy.name.includes("gato")) {
    cleanToys.push(toy);
  }
}

console.log("\nEjercicio 19 - Juguetes sin la palabra 'gato':", cleanToys);