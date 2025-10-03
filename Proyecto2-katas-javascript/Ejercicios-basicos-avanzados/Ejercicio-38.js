const users_38 = [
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

let totalVolume = 0;
let totalSounds = 0;

// Bucle for...of para recorrer el array de usuarios
for (const user of users_38) {
  // Bucle for...in para recorrer las propiedades (sonidos) del objeto favoritesSounds
  for (const soundName in user.favoritesSounds) {
    // Acceder al volumen del sonido
    totalVolume += user.favoritesSounds[soundName].volume;
    totalSounds++;
  }
}

const averageVolume = totalVolume / totalSounds;

console.log("\nEjercicio 38 - Media del volumen de todos los sonidos:", averageVolume.toFixed(2));