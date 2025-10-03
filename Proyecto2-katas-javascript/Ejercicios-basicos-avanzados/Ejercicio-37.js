const movies_37 = [
  {
    title: "Bracula: Condemor II",
    duration: 192,
    categories: ["comedia", "aventura"],
  },
  {
    title: "Spider-Man: No Way Home",
    duration: 122,
    categories: ["aventura", "acción"],
  },
  {
    title: "The Voices",
    duration: 223,
    categories: ["comedia", "thriller"],
  },
  {
    title: "Shrek",
    duration: 111,
    categories: ["comedia", "aventura", "animación"],
  },
];

const uniqueCategories = [];

for (const movie of movies_37) {
  // Recorremos el array de categorías de cada película
  for (const category of movie.categories) {
    // Si la categoría NO está ya en el array final, la añadimos
    if (!uniqueCategories.includes(category)) {
      uniqueCategories.push(category);
    }
  }
}

console.log("\nEjercicio 37 - Categorías de películas únicas:", uniqueCategories);