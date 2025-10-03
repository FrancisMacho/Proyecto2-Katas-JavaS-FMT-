const users_39 = [
  {
    name: "Alberto",
    favoritesSounds: {
      waves: { format: "mp3", volume: 50 },
      rain: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Antonio",
    favoritesSounds: {
      waves: { format: "mp3", volume: 30 },
      shower: { format: "ogg", volume: 55 },
      train: { format: "mp3", volume: 60 },
    },
  },
  {
    name: "Santiago",
    favoritesSounds: {
      shower: { format: "mp3", volume: 50 },
      train: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Laura",
    favoritesSounds: {
      waves: { format: "mp3", volume: 67 },
      wind: { format: "ogg", volume: 35 },
      firecamp: { format: "mp3", volume: 60 },
    },
  },
];

const soundCounts = {};

// Bucle for...of para recorrer el array de usuarios
for (const user of users_39) {
  // Bucle for...in para recorrer las propiedades (nombres de sonidos) del objeto favoritesSounds
  for (const soundName in user.favoritesSounds) {
    // Si el sonido ya está en el contador, incrementa
    if (soundCounts[soundName]) {
      soundCounts[soundName]++;
    } else {
      // Si es la primera vez, inicializa a 1
      soundCounts[soundName] = 1;
    }
  }
}

console.log("\nEjercicio 39 - Conteo de repeticiones de sonidos favoritos:", soundCounts);