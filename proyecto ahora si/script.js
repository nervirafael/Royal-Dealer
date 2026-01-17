// ===== CONFIGURACIÓN =====
const CONFIG = {
    apiBase: 'https://api.luxurydrive.com/v1',
    sessionTimeout: 30 * 60 * 1000, // 30 minutos
    scrollSpeed: 800,
    wheelSensitivity: 50,
    touchSensitivity: 100
};

// ===== ESTADO GLOBAL =====
let APP_STATE = {
    isLoggedIn: false,
    currentUser: null,
    favorites: [],
    cart: [],
    currentSlide: 0,
    isScrolling: false,
    isMobileMenuOpen: false,
    isSearchOpen: false
};

// ===== ELEMENTOS DEL DOM =====
const DOM = {
    // Navegación
    body: document.body,
    loginToggle: document.getElementById('loginToggle'),
    loginModal: document.getElementById('loginModal'),
    loginClose: document.getElementById('loginClose'),
    loginForm: document.getElementById('loginForm'),
    menuToggle: document.getElementById('menuToggle'),
    mobileMenu: document.getElementById('mobileMenu'),
    mobileClose: document.getElementById('mobileClose'),
    mobileLoginBtn: document.getElementById('mobileLoginBtn'),
    searchToggle: document.getElementById('searchToggle'),
    searchOverlay: document.getElementById('searchOverlay'),
    searchClose: document.getElementById('searchClose'),
    
    // Slider
    slides: document.querySelectorAll('.slide'),
    dots: document.querySelectorAll('.dot'),
    prevArrow: document.querySelector('.prev-arrow'),
    nextArrow: document.querySelector('.next-arrow'),
    
    // Scroll
    scrollProgress: document.querySelector('.scroll-progress'),
    backToTop: document.querySelector('.back-to-top'),
    
    // Mouse
    mouseFollower: document.querySelector('.mouse-follower'),
    
    // Video
    playVideo: document.getElementById('playVideo'),
    videoModal: document.getElementById('videoModal'),
    videoClose: document.getElementById('videoClose'),
    experienceVideo: document.getElementById('experienceVideo'),
    
    // Vehículos
    filterBtns: document.querySelectorAll('.filter-btn'),
    vehicleCards: document.querySelectorAll('.vehicle-card'),
    vehicleModal: document.getElementById('vehicleModal'),
    vehicleClose: document.getElementById('vehicleClose'),
    vehicleModalContent: document.getElementById('vehicleModalContent'),
    
    // Formularios
    contactForm: document.getElementById('contactForm'),
    
    // Notificaciones
    notification: document.getElementById('notification'),
    
    // Navegación links
    navLinks: document.querySelectorAll('.nav-link'),
    mobileLinks: document.querySelectorAll('.mobile-link')
};

// ===== INICIALIZACIÓN =====
function initApp() {
    console.log('🚗 Luxury Drive - Inicializando aplicación...');
    
    // Cargar estado del usuario
    loadUserState();
    
    // Inicializar componentes
    initNavigation();
    initSlider();
    initFilters();
    initScrollEffects();
    initMouseEffects();
    initModals();
    initForms();
    initAnimations();
    
    // Configurar eventos globales
    setupGlobalEvents();
    
    console.log('✅ Aplicación lista');
}

// ===== GESTIÓN DE USUARIO =====
function loadUserState() {
    const savedUser = localStorage.getItem('luxuryDrive_user');
    const savedFavorites = localStorage.getItem('luxuryDrive_favorites');
    const savedCart = localStorage.getItem('luxuryDrive_cart');
    
    if (savedUser) {
        try {
            APP_STATE.currentUser = JSON.parse(savedUser);
            APP_STATE.isLoggedIn = true;
            updateUserInterface();
        } catch (e) {
            console.error('Error cargando usuario:', e);
        }
    }
    
    if (savedFavorites) {
        APP_STATE.favorites = JSON.parse(savedFavorites);
    }
    
    if (savedCart) {
        APP_STATE.cart = JSON.parse(savedCart);
    }
}

function saveUserState() {
    if (APP_STATE.currentUser) {
        localStorage.setItem('luxuryDrive_user', JSON.stringify(APP_STATE.currentUser));
    }
    localStorage.setItem('luxuryDrive_favorites', JSON.stringify(APP_STATE.favorites));
    localStorage.setItem('luxuryDrive_cart', JSON.stringify(APP_STATE.cart));
}

function updateUserInterface() {
    if (APP_STATE.isLoggedIn && DOM.loginToggle) {
        DOM.loginToggle.innerHTML = `
            <i class="fas fa-user-check"></i>
            <span class="login-text">${APP_STATE.currentUser.name.split(' ')[0]}</span>
        `;
        DOM.loginToggle.classList.add('logged-in');
    }
}

// ===== NAVEGACIÓN =====
function initNavigation() {
    // Toggle menú móvil
    DOM.menuToggle?.addEventListener('click', () => {
        APP_STATE.isMobileMenuOpen = !APP_STATE.isMobileMenuOpen;
        DOM.mobileMenu.classList.toggle('active');
        DOM.body.classList.toggle('menu-open', APP_STATE.isMobileMenuOpen);
    });
    
    DOM.mobileClose?.addEventListener('click', () => {
        DOM.mobileMenu.classList.remove('active');
        DOM.body.classList.remove('menu-open');
        APP_STATE.isMobileMenuOpen = false;
    });
    
    // Login toggle
    DOM.loginToggle?.addEventListener('click', () => {
        DOM.loginModal.classList.add('active');
        DOM.body.classList.add('modal-open');
    });
    
    DOM.mobileLoginBtn?.addEventListener('click', () => {
        DOM.mobileMenu.classList.remove('active');
        DOM.body.classList.remove('menu-open');
        DOM.loginModal.classList.add('active');
        DOM.body.classList.add('modal-open');
    });
    
    DOM.loginClose?.addEventListener('click', () => {
        DOM.loginModal.classList.remove('active');
        DOM.body.classList.remove('modal-open');
    });
    
    // Search toggle
    DOM.searchToggle?.addEventListener('click', () => {
        DOM.searchOverlay.classList.add('active');
        APP_STATE.isSearchOpen = true;
    });
    
    DOM.searchClose?.addEventListener('click', () => {
        DOM.searchOverlay.classList.remove('active');
        APP_STATE.isSearchOpen = false;
    });
    
    // Navegación suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Cerrar menú móvil si está abierto
                if (APP_STATE.isMobileMenuOpen) {
                    DOM.mobileMenu.classList.remove('active');
                    DOM.body.classList.remove('menu-open');
                    APP_STATE.isMobileMenuOpen = false;
                }
                
                // Scroll suave
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
                
                // Actualizar navegación activa
                updateActiveNavigation(targetId);
            }
        });
    });
    
    // Observador de secciones para navegación activa
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                updateActiveNavigation('#' + entry.target.id);
            }
        });
    }, { threshold: 0.5 });
    
    sections.forEach(section => observer.observe(section));
}

function updateActiveNavigation(targetId) {
    // Actualizar nav principal
    DOM.navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === targetId);
    });
    
    // Actualizar nav móvil
    DOM.mobileLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === targetId);
    });
}

// ===== SLIDER =====
function initSlider() {
    if (DOM.slides.length === 0) return;
    
    let slideInterval;
    
    // Iniciar autoplay
    startSlider();
    
    // Controles manuales
    DOM.prevArrow?.addEventListener('click', () => {
        clearInterval(slideInterval);
        prevSlide();
        startSlider();
    });
    
    DOM.nextArrow?.addEventListener('click', () => {
        clearInterval(slideInterval);
        nextSlide();
        startSlider();
    });
    
    // Dots
    DOM.dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            goToSlide(index);
            startSlider();
        });
    });
    
    // Pausar al hacer hover
    const heroSection = document.querySelector('.hero-section');
    heroSection?.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    heroSection?.addEventListener('mouseleave', () => {
        startSlider();
    });
    
    // Funciones del slider
    function startSlider() {
        slideInterval = setInterval(() => {
            nextSlide();
        }, 5000);
    }
    
    function nextSlide() {
        APP_STATE.currentSlide = (APP_STATE.currentSlide + 1) % DOM.slides.length;
        updateSlider();
    }
    
    function prevSlide() {
        APP_STATE.currentSlide = (APP_STATE.currentSlide - 1 + DOM.slides.length) % DOM.slides.length;
        updateSlider();
    }
    
    function goToSlide(index) {
        APP_STATE.currentSlide = index;
        updateSlider();
    }
    
    function updateSlider() {
        // Ocultar todas las slides
        DOM.slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Mostrar slide actual
        DOM.slides[APP_STATE.currentSlide].classList.add('active');
        
        // Actualizar dots
        DOM.dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === APP_STATE.currentSlide);
        });
    }
}

// ===== FILTROS DE VEHÍCULOS =====
function initFilters() {
    DOM.filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover activo de todos los botones
            DOM.filterBtns.forEach(b => b.classList.remove('active'));
            // Agregar activo al botón clickeado
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            
            // Filtrar vehículos
            DOM.vehicleCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ===== SCROLL EFFECTS =====
function initScrollEffects() {
    // Actualizar indicador de scroll
    window.addEventListener('scroll', updateScrollIndicator);
    
    // Mostrar/ocultar back to top
    window.addEventListener('scroll', updateBackToTop);
    
    // Back to top click
    DOM.backToTop?.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Parallax en hero
    window.addEventListener('scroll', () => {
        const hero = document.querySelector('.hero-section');
        if (hero) {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });
}

function updateScrollIndicator() {
    if (!DOM.scrollProgress) return;
    
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    DOM.scrollProgress.style.height = `${scrollPercent}%`;
}

function updateBackToTop() {
    if (window.scrollY > 300) {
        DOM.backToTop?.classList.add('visible');
    } else {
        DOM.backToTop?.classList.remove('visible');
    }
}

// ===== MOUSE EFFECTS =====
function initMouseEffects() {
    // Seguidor del mouse
    document.addEventListener('mousemove', (e) => {
        if (!DOM.mouseFollower) return;
        
        DOM.mouseFollower.style.left = `${e.clientX}px`;
        DOM.mouseFollower.style.top = `${e.clientY}px`;
    });
    
    // Efectos hover
    const hoverElements = document.querySelectorAll('a, button, .vehicle-card, .service-card');
    
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (DOM.mouseFollower) {
                DOM.mouseFollower.classList.add('hover');
                el.style.cursor = 'none';
            }
        });
        
        el.addEventListener('mouseleave', () => {
            if (DOM.mouseFollower) {
                DOM.mouseFollower.classList.remove('hover');
            }
        });
    });
}

// ===== MODALES =====
function initModals() {
    // Cerrar modales al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeAllModals();
        }
    });
    
    // Cerrar con Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
    
    // Video modal
    DOM.playVideo?.addEventListener('click', () => {
        DOM.videoModal.classList.add('active');
        DOM.body.classList.add('modal-open');
        DOM.experienceVideo?.play();
    });
    
    DOM.videoClose?.addEventListener('click', () => {
        DOM.videoModal.classList.remove('active');
        DOM.body.classList.remove('modal-open');
        DOM.experienceVideo?.pause();
    });
    
    // Vehicle modal close
    DOM.vehicleClose?.addEventListener('click', () => {
        DOM.vehicleModal.classList.remove('active');
        DOM.body.classList.remove('modal-open');
    });
    
    // Quick view buttons
    document.querySelectorAll('.quick-view').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const vehicleId = btn.dataset.vehicle;
            openVehicleModal(vehicleId);
        });
    });
}

function closeAllModals() {
    DOM.loginModal?.classList.remove('active');
    DOM.videoModal?.classList.remove('active');
    DOM.vehicleModal?.classList.remove('active');
    DOM.searchOverlay?.classList.remove('active');
    DOM.body.classList.remove('modal-open');
    
    if (DOM.experienceVideo) {
        DOM.experienceVideo.pause();
        DOM.experienceVideo.currentTime = 0;
    }
    
    APP_STATE.isSearchOpen = false;
}

// ===== FORMULARIOS =====
function initForms() {
    // Login form
    DOM.loginForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const rememberMe = document.getElementById('rememberMe')?.checked;
        
        if (!validateEmail(email)) {
            showNotification('Por favor ingrese un email válido', 'error');
            return;
        }
        
        if (password.length < 6) {
            showNotification('La contraseña debe tener al menos 6 caracteres', 'error');
            return;
        }
        
        // Simular login
        const loginBtn = DOM.loginForm.querySelector('button[type="submit"]');
        const originalText = loginBtn.innerHTML;
        
        loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>VERIFICANDO...</span>';
        loginBtn.disabled = true;
        
        setTimeout(() => {
            // Simulación de éxito
            const mockUser = {
                id: 'user_' + Date.now(),
                email: email,
                name: email.split('@')[0],
                phone: '+34 600 000 000',
                joinDate: new Date().toISOString()
            };
            
            // Guardar sesión
            APP_STATE.isLoggedIn = true;
            APP_STATE.currentUser = mockUser;
            
            if (rememberMe) {
                localStorage.setItem('luxuryDrive_user', JSON.stringify(mockUser));
                localStorage.setItem('luxuryDrive_session_expiry', 
                    (Date.now() + CONFIG.sessionTimeout).toString());
            }
            
            // Actualizar UI
            updateUserInterface();
            
            // Cerrar modal
            closeAllModals();
            
            // Mostrar notificación
            showNotification(`¡Bienvenido, ${mockUser.name}!`, 'success');
            
            // Resetear formulario
            DOM.loginForm.reset();
            
            // Restaurar botón
            loginBtn.innerHTML = originalText;
            loginBtn.disabled = false;
            
        }, 1500);
    });
    
    // Contact form
    DOM.contactForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(DOM.contactForm);
        const name = formData.get('name') || DOM.contactForm.querySelector('input[type="text"]').value;
        const email = formData.get('email') || DOM.contactForm.querySelector('input[type="email"]').value;
        
        if (!name || !email) {
            showNotification('Por favor complete los campos obligatorios', 'error');
            return;
        }
        
        if (!validateEmail(email)) {
            showNotification('Por favor ingrese un email válido', 'error');
            return;
        }
        
        const submitBtn = DOM.contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>ENVIANDO...</span>';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            showNotification('¡Solicitud enviada! Nos pondremos en contacto pronto.', 'success');
            DOM.contactForm.reset();
            
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
    
    // Password toggle
    const passwordToggle = document.querySelector('.password-toggle');
    const passwordInput = document.getElementById('loginPassword');
    
    passwordToggle?.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        const icon = passwordToggle.querySelector('i');
        icon.classList.toggle('fa-eye');
        icon.classList.toggle('fa-eye-slash');
    });
    
    // Register button
    document.getElementById('registerBtn')?.addEventListener('click', () => {
        closeAllModals();
        showNotification('Pronto te contactaremos para completar tu registro exclusivo.', 'info');
    });
}

// ===== ANIMACIONES =====
function initAnimations() {
    // Animar números
    const counters = document.querySelectorAll('.stat-number[data-count]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                animateCounter(entry.target);
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
    
    // Animar elementos al entrar
    const animateElements = document.querySelectorAll('.animate__animated');
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate__fadeInUp');
                }, 100);
            }
        });
    }, { threshold: 0.1 });
    
    animateElements.forEach(el => animationObserver.observe(el));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (element.textContent.includes('+') ? '+' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ===== FUNCIONES DE VEHÍCULOS =====
function openVehicleModal(vehicleId) {
    const vehicles = {
        '1': {
            name: 'Lamborghini Huracán',
            price: '$350,000',
            year: '2024',
            description: 'El superdeportivo definitivo que combina tecnología de vanguardia con el ADN de Lamborghini. Con un motor V10 atmosférico que entrega 640 CV y un diseño que desafía las leyes de la aerodinámica.',
            specs: [
                'Motor: V10 5.2L atmosférico',
                'Potencia: 640 CV @ 8,000 rpm',
                'Par máximo: 600 Nm @ 6,500 rpm',
                'Transmisión: LDVI (Lamborghini Dinamica Veicolo Integrata)',
                '0-100 km/h: 3.2 segundos',
                'Velocidad máxima: 325 km/h',
                'Tracción: Integral con sistema de par vectorial'
            ],
            features: [
                'Sistema de escape deportivo activo',
                'Modos de conducción: STRADA, SPORT, CORSA',
                'Sistema de infoentretenimiento con pantalla táctil',
                'Asientos deportivos con calefacción',
                'Sistema de sonido premium',
                'Cámaras de visión 360°',
                'Asistente de mantenimiento de carril'
            ]
        },
        '2': {
            name: 'Mercedes-Maybach S680',
            price: '$225,000',
            year: '2024',
            description: 'La máxima expresión del lujo automotriz. Cada detalle ha sido cuidadosamente diseñado para ofrecer la experiencia más exclusiva en movilidad.',
            specs: [
                'Motor: V12 Biturbo 6.0L',
                'Potencia: 612 CV',
                'Par máximo: 900 Nm',
                'Transmisión: 9G-TRONIC automática',
                '0-100 km/h: 4.5 segundos',
                'Longitud: 5.46 metros',
                'Consumo: 13.5 L/100km'
            ],
            features: [
                'Asientos traseros ejecutivos con función de reposapiés',
                'Sistema de sonido Burmester® 4D High-End 3D',
                'Techo panorámico MAGIC SKY CONTROL',
                'Paquete de chófer con consola trasera desplegable',
                'Sistema de filtrado de aire ENERGIZING AIR CONTROL',
                'Pantallas traseras individuales de 11.6"',
                'Masaje térmico en asientos'
            ]
        }
    };
    
    const vehicle = vehicles[vehicleId];
    if (!vehicle) {
        showNotification('Información del vehículo no disponible', 'error');
        return;
    }
    
    const content = `
        <div class="vehicle-modal-details">
            <h3>${vehicle.name}</h3>
            <div class="vehicle-modal-price">${vehicle.price}</div>
            <div class="vehicle-modal-year">${vehicle.year}</div>
            
            <div class="vehicle-modal-description">
                <p>${vehicle.description}</p>
            </div>
            
            <div class="vehicle-modal-specs">
                <h4>Especificaciones Técnicas</h4>
                <ul>
                    ${vehicle.specs.map(spec => `<li>${spec}</li>`).join('')}
                </ul>
            </div>
            
            <div class="vehicle-modal-features">
                <h4>Características Principales</h4>
                <ul>
                    ${vehicle.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
            
            <div class="vehicle-modal-actions">
                <button class="btn btn-primary" onclick="scheduleTestDrive('${vehicle.name}')">
                    <i class="fas fa-calendar-alt"></i>
                    <span>AGENDAR PRUEBA</span>
                </button>
                <button class="btn btn-outline" onclick="requestQuote('${vehicle.name}')">
                    <i class="fas fa-file-invoice-dollar"></i>
                    <span>SOLICITAR COTIZACIÓN</span>
                </button>
            </div>
        </div>
    `;
    
    DOM.vehicleModalContent.innerHTML = content;
    DOM.vehicleModal.classList.add('active');
    DOM.body.classList.add('modal-open');
}

function scheduleTestDrive(vehicleName) {
    closeAllModals();
    showNotification(`Prueba de manejo agendada para ${vehicleName}. Te contactaremos para confirmar.`, 'success');
}

function requestQuote(vehicleName) {
    closeAllModals();
    showNotification(`Cotización solicitada para ${vehicleName}. Un asesor te contactará en breve.`, 'success');
}

// ===== NOTIFICACIONES =====
function showNotification(message, type = 'info') {
    if (!DOM.notification) return;
    
    DOM.notification.textContent = message;
    DOM.notification.className = 'notification';
    DOM.notification.classList.add(type, 'show');
    
    setTimeout(() => {
        DOM.notification.classList.remove('show');
    }, 4000);
}

// ===== UTILIDADES =====
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== EVENTOS GLOBALES =====
function setupGlobalEvents() {
    // Prevenir envío de formularios inválidos
    document.addEventListener('invalid', (e) => {
        e.preventDefault();
        e.target.classList.add('error');
        showNotification('Por favor complete correctamente todos los campos obligatorios', 'error');
    }, true);
    
    // Remover clase error al escribir
    document.addEventListener('input', (e) => {
        if (e.target.classList.contains('error')) {
            e.target.classList.remove('error');
        }
    });
    
    // Cerrar search al presionar Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && APP_STATE.isSearchOpen) {
            DOM.searchOverlay.classList.remove('active');
            APP_STATE.isSearchOpen = false;
        }
    });
    
    // Responsive
    window.addEventListener('resize', debounce(() => {
        updateScrollIndicator();
    }, 250));
}

// ===== INICIALIZAR APLICACIÓN =====
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Exportar funciones globales para debugging
window.LuxuryDrive = {
    openVehicleModal,
    showNotification,
    logout: () => {
        APP_STATE.isLoggedIn = false;
        APP_STATE.currentUser = null;
        localStorage.removeItem('luxuryDrive_user');
        localStorage.removeItem('luxuryDrive_session_expiry');
        updateUserInterface();
        showNotification('Sesión cerrada correctamente', 'info');
    },
    getUser: () => APP_STATE.currentUser
};