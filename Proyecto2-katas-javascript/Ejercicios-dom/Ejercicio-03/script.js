console.log("--- EJERCICIO 3: Estructuras Dinámicas y Eventos ---");

// 1.1 Basandote en el array siguiente, crea una lista ul > li dinámicamente
const countries11 = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const ul11 = document.createElement('ul');
ul11.innerHTML = '<h4>1.1: Países</h4>';

countries11.forEach(country => {
    const li11 = document.createElement('li');
    li11.textContent = country;
    ul11.appendChild(li11);
});
document.body.appendChild(ul11);
console.log('1.1: Lista de países insertada.');


// 1.2 Elimina el elemento que tenga la clase .fn-remove-me.
const elementToRemove32 = document.querySelector('.fn-remove-me');
if (elementToRemove32) {
    elementToRemove32.remove();
    console.log('1.2: Elemento con .fn-remove-me eliminado.');
}


// 1.3 Utiliza el array para crear dinamicamente una lista ul > li de elementos
// en el div de html con el atributo data-function="printHere".
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const targetDiv33 = document.querySelector('[data-function="printHere"]');

if (targetDiv33) {
    const ul33 = document.createElement('ul');
    cars.forEach(car => {
        const li33 = document.createElement('li');
        li33.textContent = car;
        ul33.appendChild(li33);
    });
    targetDiv33.appendChild(ul33);
    console.log('1.3: Lista de coches insertada en [data-function="printHere"].');
}


// --- Lógica para 1.4, 1.5 y 1.6 ---

// 1.4 Crea dinamicamente en el html una serie de divs que contenga un h4 para el titulo y un img.
const imageCountries = [
	{title: 'Random title 1', imgUrl: 'https://picsum.photos/300/200?random=1'},
	{title: 'Random title 2', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title 3', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title 4', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title 5', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

const mainContainer = document.createElement('div');
mainContainer.id = 'image-gallery'; 
document.body.appendChild(mainContainer);
console.log('1.4: Galería de imágenes creada.');

imageCountries.forEach(country => {
    const div = document.createElement('div');
    div.className = 'country-card';
    
    const h4 = document.createElement('h4');
    h4.textContent = country.title;

    const img = document.createElement('img');
    img.src = country.imgUrl;
    img.alt = country.title;

    // 1.6: Botón para eliminar ESTA card
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'X Eliminar esta Card (1.6)';
    
    // Al hacer click, eliminamos el DIV padre.
    deleteButton.addEventListener('click', () => {
        div.remove(); 
    });

    div.appendChild(h4);
    div.appendChild(img);
    div.appendChild(deleteButton);
    mainContainer.appendChild(div);
});


// 1.5 Basandote en el ejercicio anterior. Crea un botón que elimine el último elemento de la serie de divs.
const buttonRemoveLast = document.createElement('button');
buttonRemoveLast.textContent = '1.5: Eliminar Última Card';

buttonRemoveLast.addEventListener('click', () => {
    const cards = mainContainer.querySelectorAll('.country-card');
    
    if (cards.length > 0) {
        // Seleccionamos el ÚLTIMO elemento de la NodeList y lo eliminamos
        cards[cards.length - 1].remove();
        console.log('1.5: Última card eliminada.');
    } else {
        console.log('1.5: No quedan cards por eliminar.');
    }
});

// Insertamos el botón antes de la galería de imágenes
document.body.insertBefore(buttonRemoveLast, mainContainer);