const movies_23 = [
  { name: "Titan A.E.", durationInMinutes: 130 },
  { name: "Nightmare before Christmas", durationInMinutes: 225 },
  { name: "Inception", durationInMinutes: 165 },
  { name: "The Lord of the Rings", durationInMinutes: 967 },
  { name: "Star Wars: A New Hope", durationInMinutes: 214 },
  { name: "Terminator", durationInMinutes: 140 },
  { name: "Spirited Away", durationInMinutes: 80 },
  { name: "The Matrix", durationInMinutes: 136 },
  { name: "Amélie", durationInMinutes: 110 },
  { name: "Eternal Sunshine of the Spotless Mind", durationInMinutes: 108 },
];

const peliculaPequena = [];
const peliculaMediana = [];
const peliculaGrande = [];

for (const movie of movies_23) {
  const duration = movie.durationInMinutes;
  if (duration < 100) {
    peliculaPequena.push(movie);
  } else if (duration >= 100 && duration < 200) {
    peliculaMediana.push(movie);
  } else {
    // duration >= 200
    peliculaGrande.push(movie);
  }
}

console.log("\nEjercicio 23 - Películas Pequeñas (<100 min):", peliculaPequena);
console.log("Ejercicio 23 - Películas Medianas (100-199 min):", peliculaMediana);
console.log("Ejercicio 23 - Películas Grandes (>=200 min):", peliculaGrande);