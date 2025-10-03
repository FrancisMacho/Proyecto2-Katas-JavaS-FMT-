const mutants = [
  { name: 'Wolverine', power: 'regeneration' },
  { name: 'Magneto', power: 'magnetism' },
  { name: 'Professor X', power: 'telepathy' },
  { name: 'Jean Grey', power: 'telekinesis' },
  { name: 'Rogue', power: 'power absorption' },
  { name: 'Storm', power: 'weather manipulation' },
  { name: 'Mystique', power: 'shape-shifting' },
  { name: 'Beast', power: 'superhuman strength' },
  { name: 'Colossus', power: 'steel skin' },
  { name: 'Nightcrawler', power: 'teleportation' }
];

function findMutantByPower(mutantsList, power) {
  const matchingMutants = [];

  for (const mutant of mutantsList) {
    if (mutant.power === power) {
      matchingMutants.push(mutant.name);
    }
  }

  if (matchingMutants.length > 0) {
    const names = matchingMutants.join(', ');
    return `Mutante(s) con el poder '${power}' encontrado(s): ${names}.`;
  } else {
    return `No se encontró ningún mutante con el poder '${power}'.`;
  }
}

console.log(
  "\nEjercicio 35 - Buscar poder 'regeneration':",
  findMutantByPower(mutants, 'regeneration')
);
console.log(
  "Ejercicio 35 - Buscar poder 'teleportation':",
  findMutantByPower(mutants, 'teleportation')
);
console.log(
  "Ejercicio 35 - Buscar poder 'invisibilidad':",
  findMutantByPower(mutants, 'invisibilidad')
);