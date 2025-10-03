const aldeanos = ["Fibrilio", "Narciso", "Vacarena", "Tendo", "Nendo"];

console.log("\nEjercicio 4 - Array Manipulation:");

// 4.1 - Saca a "Tendo" por consola atacando su posición.
console.log("4.1 Tendo:", aldeanos[3]);

// 4.2 - Coloca en el último lugar de este array a "Cervasio".
aldeanos.push("Cervasio");
console.log("4.2 Añadido Cervasio:", aldeanos);

// 4.3 - Cambia el primer elemento de este array por "Bambina".
aldeanos[0] = "Bambina";
console.log("4.3 Primer elemento cambiado:", aldeanos);

// 4.4 - Dale la vuelta a este array.
aldeanos.reverse();
console.log("4.4 Array al revés:", aldeanos);

// 4.5 - Cambia a "Narciso" por "Canela" haciendo uso de un método de array.
// Primero se busca el índice de "Narciso" (si es que existe en el array actual)
const indexNarciso = aldeanos.indexOf("Narciso");
if (indexNarciso !== -1) {
  // .splice(índice, númeroDeElementosAEliminar, elementoAReemplazar)
  aldeanos.splice(indexNarciso, 1, "Canela");
}
console.log("4.5 Narciso por Canela:", aldeanos);

// 4.6 - Imprime por consola el último elemento de este array sin atacar a la posición explicitamente
console.log("4.6 Último elemento:", aldeanos[aldeanos.length - 1]);