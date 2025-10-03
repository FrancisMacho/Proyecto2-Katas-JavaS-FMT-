const movies_25 = [
  { title: 'The Matrix', releaseYear: 1999 },
  { title: 'Star Wars: Episode IV – A New Hope', releaseYear: 1977 },
  { title: 'Inception', releaseYear: 2010 },
  { title: 'Jurassic Park', releaseYear: 1993 },
  { title: 'The Shawshank Redemption', releaseYear: 1994 },
  { title: 'Pulp Fiction', releaseYear: 1994 },
  { title: 'Avatar', releaseYear: 2009 },
  { title: 'The Dark Knight', releaseYear: 2008 },
  { title: 'Fight Club', releaseYear: 1999 },
  { title: 'Forrest Gump', releaseYear: 1994 }
];

let before2000 = 0;
let afterOr2000 = 0;

for (const movie of movies_25) {
  if (movie.releaseYear < 2000) {
    before2000++;
  } else {
    afterOr2000++;
  }
}

console.log("\nEjercicio 25 - Conteo de películas:");
console.log("Películas de antes del año 2000:", before2000);
console.log("Películas de 2000 o posterior:", afterOr2000);