// EJERCICIO 6: ARRAY METHOD .REDUCE()

const exams = [
    {name: 'Yuyu Cabeza Crack', score: 5},
    {name: 'Maria Aranda Jimenez', score: 1},
    {name: 'Cristóbal Martínez Lorenzo', score: 6},
    {name: 'Mercedez Regrera Brito', score: 7},
    {name: 'Pamela Anderson', score: 3},
    {name: 'Enrique Perez Lijó', score: 6},
    {name: 'Pedro Benitez Pacheco', score: 8},
    {name: 'Ayumi Hamasaki', score: 4},
    {name: 'Robert Kiyosaki', score: 2},
    {name: 'Keanu Reeves', score: 10}
];

// 6.1 Dado el siguiente array, haz una suma de todos las notas de los examenes de
// los alumnos usando la función .reduce().

const totalScore = exams.reduce((accumulator, exam) => {
    // El acumulador (accumulator) es la suma hasta el momento.
    // sumamos la nota (exam.score) al acumulador.
    return accumulator + exam.score;
}, 0); // El 0 es el valor inicial del acumulador

console.log("6.1 Suma de todas las notas:", totalScore);
console.log('--------------------');


// 6.2 Dado el mismo array, haz una suma de todos las notas de los examenes de los
// alumnos que esten aprobados (score >= 5) usando la función .reduce().

const approvedScoreSum = exams.reduce((accumulator, exam) => {
    // Verificamos si la nota está aprobada
    if (exam.score >= 5) {
        // Si está aprobada, la añadimos a la suma
        return accumulator + exam.score;
    }
    // Si no está aprobada, devolvemos el acumulador sin cambios
    return accumulator;
}, 0); // El 0 es el valor inicial del acumulador

console.log("6.2 Suma de notas aprobadas (>= 5):", approvedScoreSum);
console.log('--------------------');


// 6.3 Dado el mismo array, haz la media de las notas de todos los examenes .reduce().

// Se usa .reduce() para obtener la suma (como en el 6.1) y luego se divide entre la cantidad de elementos.
const sumForAverage = exams.reduce((accumulator, exam) => accumulator + exam.score, 0);

const averageScore = sumForAverage / exams.length;

console.log("6.3 Media de todas las notas:");
console.log(`Suma total: ${sumForAverage}`);
console.log(`Número de exámenes: ${exams.length}`);
console.log(`Media: ${averageScore.toFixed(2)}`); // Usamos toFixed(2) para mejor presentación
console.log('--------------------');