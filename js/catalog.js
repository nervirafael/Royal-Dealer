// Datos de ejemplo para el catálogo de autos CON IMÁGENES LOCALES
const cars = [
    {
        id: 1,
        name: "Toyota Corolla 2022",
        type: "sedan",
        condition: "new",
        fuel: "Híbrido",
        transmission: "Automático",
        price: 24500,
        color: "Azul",
        image: "images/cars/toyota-corolla.jpg "   // ruta local
    },
    {
        id: 2,
        name: "Ford Mustang 2021",
        type: "coupe",
        condition: "used",
        fuel: "Gasolina",
        transmission: "Manual",
        price: 32800,
        color: "Rojo",
        image: "images/cars/Ford Mustanng.jpg"    // Ruta LOCAL
    },
    {
        id: 3,
        name: "Honda Civic 2023",
        type: "sedan",
        condition: "new",
        fuel: "Gasolina",
        transmission: "Automático",
        price: 22900,
        color: "Blanco",
        image: "images/cars/Honda Civic.jpg"     // Ruta LOCAL
    },
    {
        id: 4,
        name: "Jeep Wrangler 2022",
        type: "suv",
        condition: "used",
        fuel: "Gasolina",
        transmission: "Automático",
        price: 38500,
        color: "Negro",
        image: "images/cars/Jeep Wrangler.jpg"   // Ruta LOCAL
    },
    {
        id: 5,
        name: "Toyota RAV4 2023",
        type: "suv",
        condition: "new",
        fuel: "Híbrido",
        transmission: "Automático",
        price: 31200,
        color: "Gris",
        image: "images/cars/Toyota RAV4.jpg"     // Ruta LOCAL
    },
    {
        id: 6,
        name: "Nissan Sentra 2021",
        type: "sedan",
        condition: "used",
        fuel: "Gasolina",
        transmission: "Automático",
        price: 19800,
        color: "Plata",
        image: "images/cars/Nissan Sentra.jpg"   // Ruta LOCAL
    },
    {
        id: 7,
        name: "BMW X5 2022",
        type: "suv",
        condition: "new",
        fuel: "Gasolina",
        transmission: "Automático",
        price: 62500,
        color: "Azul Marino",
        image: "images/cars/BMW X5 2022.jpg"          // Ruta LOCAL
    },
    {
        id: 8,
        name: "Hyundai Tucson 2023",
        type: "suv",
        condition: "new",
        fuel: "Gasolina",
        transmission: "Automático",
        price: 27500,
        color: "Blanco",
        image: "images/cars/Hyundai Tucson.jpg"  // Ruta LOCAL
    }
];

// Función para manejar errores en la carga de imágenes
function handleImageError(imgElement) {
    imgElement.style.backgroundImage = 'none';
    imgElement.classList.add('fallback');
    imgElement.innerHTML = '<i class="fas fa-car"></i>';
}

// Función para renderizar los autos en el catálogo
function renderCars(filter = "all") {
    const catalogGrid = document.querySelector('.catalog-grid');
    
    // Filtrar autos según el filtro seleccionado
    let filteredCars = cars;
    
    if (filter !== "all") {
        filteredCars = cars.filter(car => 
            car.type === filter || car.condition === filter
        );
    }
    
    // Limpiar el contenedor
    catalogGrid.innerHTML = '';
    
    // Verificar si hay resultados
    if (filteredCars.length === 0) {
        catalogGrid.innerHTML = '<p class="no-results">No se encontraron vehículos con los filtros seleccionados.</p>';
        return;
    }
    
    // Crear tarjetas para cada auto
    filteredCars.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card catalog-card';
        carCard.setAttribute('data-type', car.type);
        carCard.setAttribute('data-condition', car.condition);
        
        // HTML con imagen LOCAL
        carCard.innerHTML = `
            <div class="car-image" 
                 style="background-image: url('${car.image}'); background-size: cover; background-position: center; height: 200px;"
                 onerror="handleImageError(this)">
            </div>
            <div class="car-info">
                <h3>${car.name}</h3>
                <p><i class="fas fa-gas-pump"></i> ${car.fuel} | <i class="fas fa-cogs"></i> ${car.transmission}</p>
                <p><i class="fas fa-palette"></i> ${car.color} | <i class="fas fa-tag"></i> ${car.condition === 'new' ? 'Nuevo' : 'Usado'}</p>
                <p class="price">$${car.price.toLocaleString()}</p>
                <button class="btn-small" onclick="showCarDetails(${car.id})">Ver detalles</button>
            </div>
        `;
        
        catalogGrid.appendChild(carCard);
    });
}

// Función para mostrar detalles del auto
function showCarDetails(carId) {
    const car = cars.find(c => c.id === carId);
    
    if (car) {
        alert(`Detalles de ${car.name}\n\nTipo: ${car.type.toUpperCase()}\nCombustible: ${car.fuel}\nTransmisión: ${car.transmission}\nColor: ${car.color}\nCondición: ${car.condition === 'new' ? 'Nuevo' : 'Usado'}\n\nPrecio: $${car.price.toLocaleString()}`);
    }
}

// Configurar filtros
document.addEventListener('DOMContentLoaded', function() {
    // Renderizar todos los autos al cargar la página
    renderCars();
    
    // Configurar botones de filtro
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remover clase active de todos los botones
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            // Obtener el filtro del botón
            const filter = this.getAttribute('data-filter');
            
            // Renderizar autos con el filtro seleccionado
            renderCars(filter);
        });
    });
});