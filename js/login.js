// Sistema de Login para AutoDealer
document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.getElementById('togglePassword');
    const loginButton = document.getElementById('loginButton');
    const buttonText = document.getElementById('buttonText');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');
    const errorText = document.getElementById('errorText');
    const successText = document.getElementById('successText');
    
    // Modal de recuperación de contraseña
    const forgotPasswordLink = document.querySelector('.forgot-password');
    const forgotPasswordModal = document.getElementById('forgotPasswordModal');
    const closeModalButton = document.getElementById('closeModalButton');
    const sendResetButton = document.getElementById('sendResetButton');
    const resetEmailInput = document.getElementById('resetEmail');
    
    // Mostrar/ocultar contraseña
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Cambiar ícono
        const icon = this.querySelector('i');
        if (type === 'text') {
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    });
    
    // Mostrar modal de recuperación de contraseña
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            forgotPasswordModal.style.display = 'flex';
        });
    }
    
    // Cerrar modal
    if (closeModalButton) {
        closeModalButton.addEventListener('click', function() {
            forgotPasswordModal.style.display = 'none';
        });
    }
    
    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', function(e) {
        if (e.target === forgotPasswordModal) {
            forgotPasswordModal.style.display = 'none';
        }
    });
    
    // Enviar enlace de recuperación
    if (sendResetButton) {
        sendResetButton.addEventListener('click', function() {
            const email = resetEmailInput.value.trim();
            
            if (!validateEmail(email)) {
                showError('Por favor ingresa un correo electrónico válido');
                return;
            }
            
            // Simular envío de correo
            sendResetButton.disabled = true;
            sendResetButton.textContent = 'Enviando...';
            
            setTimeout(() => {
                showSuccess(`Se ha enviado un enlace de recuperación a ${email}`);
                forgotPasswordModal.style.display = 'none';
                sendResetButton.disabled = false;
                sendResetButton.textContent = 'Enviar Enlace';
                resetEmailInput.value = '';
            }, 1500);
        });
    }
    
    // Validar formulario de login
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener valores
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        const remember = document.getElementById('remember').checked;
        
        // Validar campos
        if (!validateEmail(email)) {
            showError('Por favor ingresa un correo electrónico válido');
            return;
        }
        
        if (password.length < 6) {
            showError('La contraseña debe tener al menos 6 caracteres');
            return;
        }
        
        // Mostrar estado de carga
        loginButton.disabled = true;
        buttonText.textContent = 'Verificando...';
        loadingSpinner.style.display = 'inline-block';
        
        // Simular petición al servidor
        setTimeout(() => {
            // En un sistema real, aquí harías una petición a un servidor
            // Por ahora, simulamos un login con credenciales de prueba
            
            // Credenciales de prueba
            const testUsers = [
                { email: 'admin@autodealer.com', password: 'admin123', name: 'Administrador', role: 'admin' },
                { email: 'vendedor@autodealer.com', password: 'vendedor123', name: 'Juan Pérez', role: 'seller' },
                { email: 'cliente@ejemplo.com', password: 'cliente123', name: 'Carlos Gómez', role: 'client' }
            ];
            
            // Buscar usuario
            const user = testUsers.find(u => u.email === email && u.password === password);
            
            if (user) {
                // Login exitoso
                showSuccess(`¡Bienvenido ${user.name}!`);
                
                // Guardar datos de sesión (en un sistema real usarías cookies o localStorage)
                const userData = {
                    email: user.email,
                    name: user.name,
                    role: user.role,
                    loggedIn: true,
                    remember: remember
                };
                
                localStorage.setItem('autodealer_user', JSON.stringify(userData));
                
                // Redirigir después de 1.5 segundos
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
                
            } else {
                // Login fallido
                showError('Correo electrónico o contraseña incorrectos');
                
                // Restaurar botón
                loginButton.disabled = false;
                buttonText.textContent = 'Iniciar Sesión';
                loadingSpinner.style.display = 'none';
            }
        }, 1500); // Simular demora de red
    });
    
    // Botones de login social (simulación)
    document.querySelectorAll('.social-button').forEach(button => {
        button.addEventListener('click', function() {
            const provider = this.classList.contains('google') ? 'Google' : 'Facebook';
            alert(`En un sistema real, esto te redirigiría a ${provider} para autenticación.`);
        });
    });
    
    // Función para validar email
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Función para mostrar mensaje de error
    function showError(message) {
        errorText.textContent = message;
        errorMessage.style.display = 'block';
        successMessage.style.display = 'none';
        
        // Ocultar después de 5 segundos
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 5000);
    }
    
    // Función para mostrar mensaje de éxito
    function showSuccess(message) {
        successText.textContent = message;
        successMessage.style.display = 'block';
        errorMessage.style.display = 'none';
    }
    
    // Verificar si ya hay una sesión activa
    checkSession();
});

// Función para verificar sesión (se puede usar en otras páginas)
function checkSession() {
    const userData = localStorage.getItem('autodealer_user');
    
    if (userData) {
        const user = JSON.parse(userData);
        
        // Si la sesión está expirada (simulación)
        // En un sistema real, verificarías con el servidor
        if (user.loggedIn) {
            console.log(`Usuario autenticado: ${user.name} (${user.role})`);
            
            // Actualizar navegación si estamos en una página con menú
            const loginLink = document.querySelector('nav a[href="login.html"]');
            if (loginLink) {
                loginLink.innerHTML = '<i class="fas fa-user"></i> Mi Cuenta';
                loginLink.href = 'dashboard.html';
            }
        }
    }
}

// Función para cerrar sesión
function logout() {
    localStorage.removeItem('autodealer_user');
    window.location.href = 'login.html';
}