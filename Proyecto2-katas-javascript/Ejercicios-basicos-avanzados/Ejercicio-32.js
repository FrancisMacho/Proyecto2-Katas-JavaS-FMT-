const xMen = [
  { name: 'Wolverine', year: 1974 },
  { name: 'Cyclops', year: 1963 },
  { name: 'Storm', year: 1975 },
  { name: 'Phoenix', year: 1963 },
  { name: 'Beast', year: 1963 },
  { name: 'Gambit', year: 1990 },
  { name: 'Nightcrawler', year: 1975 },
  { name: 'Magneto', year: 1963 },
  { name: 'Professor X', year: 1963 },
  { name: 'Mystique', year: 1978 }
];

function findOldestXMen(xMenList) {
  if (xMenList.length === 0) return null;

  let oldestMember = xMenList[0];
  let oldestYear = oldestMember.year;

  for (let i = 1; i < xMenList.length; i++) {
    // Si encontramos un miembro con un año de aparición *anterior* (más pequeño), es el más antiguo
    if (xMenList[i].year < oldestYear) {
      oldestYear = xMenList[i].year;
      oldestMember = xMenList[i];
    }
  }

  return oldestMember;
}

console.log("\nEjercicio 32 - Miembro más antiguo de X-Men:", findOldestXMen(xMen));