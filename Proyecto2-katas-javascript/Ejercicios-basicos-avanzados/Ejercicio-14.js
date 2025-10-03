const words = [
  'code',
  'repeat',
  'eat',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code'
];

function repeatCounter(list) {
  const counts = {};

  for (const word of list) {
    // Si la palabra ya está en el objeto, incrementa su contador
    if (counts[word]) {
      counts[word]++;
    } else {
      // Si es la primera vez que se encuentra, inicializa el contador a 1
      counts[word] = 1;
    }
  }

  return counts;
}

console.log("\nEjercicio 14 - repeatCounter:", repeatCounter(words));