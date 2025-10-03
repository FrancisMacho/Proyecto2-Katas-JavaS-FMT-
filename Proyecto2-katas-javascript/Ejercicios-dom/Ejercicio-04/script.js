console.log("--- EJERCICIO 4: Eventos de Usuario ---");

// 1.1 Añade un evento 'click' al botón con id #btnToClick
const buttonToClick = document.querySelector('#btnToClick');

if (buttonToClick) {
    buttonToClick.addEventListener('click', (event) => {
        // Ejecuta un console.log con el objeto evento completo
        console.log('4.1 - Evento CLICK disparado. Objeto Evento:', event); 
    });
    console.log('4.1: Evento click añadido al botón.');
}


// 1.2 Añade un evento 'focus' al input con clase .focus
const inputFocus = document.querySelector('.focus');

if (inputFocus) {
    inputFocus.addEventListener('focus', (event) => {
        // Muestra el valor del input (target) al hacer focus en él
        console.log('4.2 - Evento FOCUS. Valor del input:', event.target.value);
    });
    console.log('4.2: Evento focus añadido al input.');
}


// 1.3 Añade un evento 'input' al input con clase .value
const inputValue = document.querySelector('.value');

if (inputValue) {
    inputValue.addEventListener('input', (event) => {
        // Muestra el valor del input *mientras* el usuario escribe (en tiempo real)
        console.log('4.3 - Evento INPUT. Valor actual:', event.target.value);
    });
    console.log('4.3: Evento input añadido al input.');
}