const tracks = [
  { title: 'Enter Sandman', genre: 'Metal' },
  { title: 'Back in Black', genre: 'Rock' },
  { title: 'Bohemian Rhapsody', genre: 'Rock' },
  { title: 'Blinding Lights', genre: 'Pop' },
  { title: 'Old Town Road', genre: 'Country' },
  { title: 'Smells Like Teen Spirit', genre: 'Grunge' },
  { title: 'Bad Guy', genre: 'Pop' },
  { title: 'Thunderstruck', genre: 'Rock' },
  { title: 'Hotel California', genre: 'Rock' },
  { title: 'Stairway to Heaven', genre: 'Rock' }
];

const tracksByGenre = {};

for (const track of tracks) {
  const genre = track.genre;

  // Si la clave del género no existe, la inicializamos con un array vacío
  if (!tracksByGenre[genre]) {
    tracksByGenre[genre] = [];
  }

  // Agregamos la canción al array de su género
  tracksByGenre[genre].push(track.title);
}

console.log("\nEjercicio 30 - Canciones agrupadas por género:", tracksByGenre);