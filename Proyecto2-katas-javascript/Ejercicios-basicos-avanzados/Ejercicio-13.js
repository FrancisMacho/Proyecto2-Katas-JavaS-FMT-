const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];

function nameFinder(nameList, targetName) {
  const index = nameList.indexOf(targetName);

  if (index !== -1) {
    return { found: true, position: index };
  } else {
    return { found: false };
  }
}

console.log("\nEjercicio 13 - nameFinder ('Tony'):", nameFinder(names, 'Tony'));
console.log("\nEjercicio 13 - nameFinder ('Scott'):", nameFinder(names, 'Scott'));