const starWarsMovies = [
  { title: 'A New Hope', releaseYear: 1977 },
  { title: 'The Empire Strikes Back', releaseYear: 1980 },
  { title: 'Return of the Jedi', releaseYear: 1983 },
  { title: 'The Phantom Menace', releaseYear: 1999 },
  { title: 'Attack of the Clones', releaseYear: 2002 },
  { title: 'Revenge of the Sith', releaseYear: 2005 },
  { title: 'The Force Awakens', releaseYear: 2015 },
  { title: 'The Last Jedi', releaseYear: 2017 },
  { title: 'The Rise of Skywalker', releaseYear: 2019 },
  { title: 'Rogue One', releaseYear: 2016 },
  { title: 'Solo', releaseYear: 2018 }
];

const moviesByDecade = {};

for (const movie of starWarsMovies) {
  // Calculamos la década: (1977 / 10) = 197.7 -> Math.floor(197.7) = 197 -> 197 * 10 = '1970'
  const decade = Math.floor(movie.releaseYear / 10) * 10;
  const decadeString = `${decade}s`; // '1970s'

  // Si la clave de la década no existe, la inicializamos con un array vacío
  if (!moviesByDecade[decadeString]) {
    moviesByDecade[decadeString] = [];
  }

  // Agregamos la película al array de su década
  moviesByDecade[decadeString].push(movie.title);
}

console.log("\nEjercicio 29 - Películas de Star Wars agrupadas por década:", moviesByDecade);