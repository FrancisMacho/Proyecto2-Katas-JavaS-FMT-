console.log("--- EJERCICIO 5: Layout Básico de Álbumes ---");

const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

// 1. Crear el contenedor principal para la sección (Simula el componente de la "web")
const albumSection = document.createElement('section');
albumSection.id = 'album-list-component';

// Aplicar estilos en línea para el layout de "web completa"
albumSection.style.maxWidth = '550px';
albumSection.style.margin = '40px auto';
albumSection.style.padding = '25px';
albumSection.style.backgroundColor = '#1e2022'; // Fondo oscuro
albumSection.style.color = '#e0e0e0'; // Texto claro
albumSection.style.borderRadius = '10px';
albumSection.style.fontFamily = 'Arial, sans-serif';
albumSection.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.5)';


// 2. Título de la sección
const title5 = document.createElement('h2');
title5.textContent = '🎶 Top 5 Álbumes de Metal 🎸';
title5.style.color = '#ffcc00'; // Color de acento
title5.style.textAlign = 'center';
title5.style.borderBottom = '2px solid #333';
title5.style.paddingBottom = '10px';
albumSection.appendChild(title5);


// 3. Crear la lista ul
const ul5 = document.createElement('ul');
ul5.style.listStyle = 'none'; // Quitar viñetas
ul5.style.padding = '0';
ul5.style.marginTop = '20px';

albums.forEach(album => {
    const li5 = document.createElement('li');
    li5.textContent = `▶️ ${album}`;
    
    // Estilos para cada elemento de la lista
    li5.style.padding = '12px 15px';
    li5.style.borderBottom = '1px solid #333';
    li5.style.transition = 'background-color 0.3s';
    
    // Simular interactividad con eventos (efecto hover)
    li5.addEventListener('mouseover', () => {
        li5.style.backgroundColor = '#303030';
    });
    li5.addEventListener('mouseout', () => {
        li5.style.backgroundColor = 'transparent';
    });
    
    ul5.appendChild(li5);
});
albumSection.appendChild(ul5);


// 4. Pie de página o Copyright
const footer5 = document.createElement('p');
footer5.textContent = '© 2024 Proyecto JavaScript Katas - Lista Dinámica';
footer5.style.textAlign = 'center';
footer5.style.marginTop = '30px';
footer5.style.fontSize = '0.75em';
footer5.style.color = '#999';
albumSection.appendChild(footer5);


// 5. Insertar la sección completa en el body del documento
document.body.appendChild(albumSection);

// Nota: Para una mejor "apariencia de web completa", se podría añadir un fondo al body
document.body.style.backgroundColor = '#444';