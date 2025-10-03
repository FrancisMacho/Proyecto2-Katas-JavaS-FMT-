console.log("--- EJERCICIO 2: Creación, Inserción y Eliminación ---");

// 2.1 Inserta dinamicamente en un html un div vacio con javascript.
const div21 = document.createElement('div');
div21.textContent = '2.1: Div vacío insertado.';
document.body.appendChild(div21);
console.log('2.1: Div vacío insertado.');


// 2.2 Inserta dinamicamente en un html un div que contenga una p con javascript.
const div22 = document.createElement('div');
const p22 = document.createElement('p');
p22.textContent = '2.2: P dentro de Div';
div22.appendChild(p22);
document.body.appendChild(div22);
console.log('2.2: Div con P insertado.');


// 2.3 Inserta dinamicamente en un html un div que contenga 6 p utilizando un loop con javascript.
const div23 = document.createElement('div');
div23.innerHTML = '<h4>2.3: Contenedor con 6 Párrafos (Loop)</h4>';
for (let i = 0; i < 6; i++) {
    const p23 = document.createElement('p');
    p23.textContent = `Párrafo de loop #${i + 1}`;
    div23.appendChild(p23);
}
document.body.appendChild(div23);
console.log('2.3: 6 Párrafos en un Div insertados.');


// 2.4 Inserta dinamicamente con javascript en un html una p con el texto 'Soy dinámico!'.
const p24 = document.createElement('p');
p24.textContent = '2.4: Soy dinámico!';
document.body.appendChild(p24);
console.log('2.4: Párrafo dinámico insertado.');


// 2.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'.
const h2 = document.querySelector('h2.fn-insert-here');
if (h2) {
    h2.textContent = '2.5: Wubba Lubba dub dub';
    console.log('2.5: Texto insertado en h2.');
}


// 2.6 Basandote en el siguiente array crea una lista ul > li con los textos del array.
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const ul26 = document.createElement('ul');
ul26.innerHTML = '<h4>2.6: Lista de Apps</h4>';

apps.forEach(app => {
    const li26 = document.createElement('li');
    li26.textContent = app;
    ul26.appendChild(li26);
});
document.body.appendChild(ul26);
console.log('2.6: Lista de apps insertada.');


// 2.7 Elimina todos los nodos que tengan la clase .fn-remove-me
const elementsToRemove = document.querySelectorAll('.fn-remove-me');
elementsToRemove.forEach(element => {
    element.remove();
});
console.log('2.7: Elementos con .fn-remove-me eliminados (verifica en el HTML)');


// 2.8 Inserta una p con el texto 'Voy en medio!' entre los dos div.
// Seleccionamos los dos divs vacíos originales: #div-ref-1 y #div-ref-2.
const divRef2 = document.querySelector('#div-ref-2'); 

if (divRef2) {
    const p28 = document.createElement('p');
    p28.textContent = '2.8: Voy en medio!';

    // Usamos insertBefore para añadir el nuevo <p> *antes* del segundo div.
    divRef2.parentNode.insertBefore(p28, divRef2);
    console.log('2.8: Párrafo insertado entre los dos divs.');
}


// 2.9 Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase .fn-insert-here
const divsToInsertInto = document.querySelectorAll('div.fn-insert-here');

divsToInsertInto.forEach(div => {
    const p29 = document.createElement('p');
    p29.textContent = '2.9: Voy dentro!';
    div.appendChild(p29);
});
console.log('2.9: Párrafos insertados dentro de los divs con .fn-insert-here.');