const capitals = {
  Spain: 'Madrid',
  France: 'Paris',
  Italy: 'Rome',
  Germany: 'Berlin',
  Portugal: 'Lisbon',
  Poland: 'Warsaw',
  Greece: 'Athens',
  Austria: 'Vienna',
  Hungary: 'Budapest',
  Ireland: 'Dublin'
};

function getCapital(country) {
  // Accede directamente a la propiedad del objeto
  const capital = capitals[country];

  if (capital) {
    return `La capital de ${country} es ${capital}.`;
  } else {
    return `Lo siento, la capital de ${country} no se encuentra en la lista.`;
  }
}

console.log("\nEjercicio 33 - Capital de España:", getCapital('Spain'));
console.log("Ejercicio 33 - Capital de México:", getCapital('Mexico'));