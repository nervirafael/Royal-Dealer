// Toggle del menú en dispositivos móviles
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navUl = document.querySelector('nav ul');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navUl.classList.toggle('show');
        });
    }
    
    // Cerrar menú al hacer clic en un enlace
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                navUl.classList.remove('show');
            }
        });
    });
    
    // Validación básica de formulario de contacto
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Validación simple
            if (name === '' || email === '' || message === '') {
                alert('Por favor, complete todos los campos.');
                return;
            }
            
            if (!validateEmail(email)) {
                alert('Por favor, ingrese un correo electrónico válido.');
                return;
            }
            
            // Simular envío del formulario
            alert('¡Gracias por su mensaje! Nos pondremos en contacto pronto.');
            contactForm.reset();
        });
    }
    
    // Función para validar email
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Actualizar año en el footer
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
// Verificar sesión en todas las páginas
function checkSessionOnAllPages() {
    const userData = localStorage.getItem('autodealer_user');
    
    if (userData) {
        const user = JSON.parse(userData);
        
        // Actualizar enlace de login a "Mi Cuenta"
        const loginLink = document.querySelector('nav a[href="login.html"]');
        if (loginLink) {
            loginLink.innerHTML = '<i class="fas fa-user"></i> Mi Cuenta';
            loginLink.href = 'dashboard.html';
        }
    }
}

// Llamar a la función cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    // Tu código existente...
    
    // Agregar esta línea:
    checkSessionOnAllPages();
});