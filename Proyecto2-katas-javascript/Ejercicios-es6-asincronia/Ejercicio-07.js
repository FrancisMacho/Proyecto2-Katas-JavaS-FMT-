// EJERCICIO 7: COMBINACIÓN DE MÉTODOS (filter, reduce, find)

const videogames = [
    {name: 'Final Fantasy VII', genders: ['RPG'], score: 9.5},
    {name: 'Assasins Creed Valhalla', genders: ['Aventura', 'RPG'], score: 4.5},
    {name: 'The Last of Us 2', genders: ['Acción', 'Aventura'], score: 9.8},
    {name: 'Super Mario Bros', genders: ['Plataforma'], score: 8.5},
    {name: 'Genshin Impact', genders: ['RPG', 'Aventura'], score: 7.5},
    {name: 'Legend of Zelda: Breath of the wild', genders: ['RPG'], score: 10},
];

// 1. Filtrar los videojuegos que contengan el género 'RPG'.
// Usamos .filter() y dentro, .find() o .includes() para verificar el array 'genders'.
const rpgGames = videogames.filter(game => {
    // game.genders.includes('RPG') es la forma más limpia, pero usaremos .find()
    // para cumplir con la sugerencia del ejercicio.
    return game.genders.find(gender => gender === 'RPG');
    
    // Alternativa más simple: return game.genders.includes('RPG');
});

console.log("7.1 Videojuegos filtrados (RPG):");
console.log(rpgGames);


// 2. Calcular la suma total de los .score de los videojuegos filtrados usando .reduce().
const totalRpgScore = rpgGames.reduce((accumulator, game) => {
    return accumulator + game.score;
}, 0); // El valor inicial es 0

console.log(`\nSuma total de scores de RPG: ${totalRpgScore.toFixed(1)}`);


// 3. Calcular la media dividiendo la suma total entre la cantidad de juegos.
const numberOfRpgGames = rpgGames.length;
let averageRpgScore = 0;

if (numberOfRpgGames > 0) {
    averageRpgScore = totalRpgScore / numberOfRpgGames;
}

console.log(`Número de juegos RPG: ${numberOfRpgGames}`);
console.log(`\n7.1 Media de score de los juegos RPG: ${averageRpgScore.toFixed(2)}`);
console.log('--------------------');