const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];

function removeDuplicates(list) {
  const uniqueList = [];
  for (const element of list) {
    // Si el elemento NO está ya en el nuevo array, lo añadimos
    if (!uniqueList.includes(element)) {
      uniqueList.push(element);
    }
  }
  return uniqueList;
}

console.log("\nEjercicio 12 - removeDuplicates:", removeDuplicates(duplicates));