// Navegación: Resaltar sección activa
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNav() {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', highlightNav);

// Menú hamburguesa
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer clic en un link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (n >= slides.length) currentSlide = 0;
    if (n < 0) currentSlide = slides.length - 1;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    currentSlide++;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide--;
    showSlide(currentSlide);
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

// Auto-slide cada 5 segundos
setInterval(nextSlide, 5000);

// Modal de Módulos
const moduleButtons = document.querySelectorAll('.module-btn');
const modal = document.getElementById('moduleModal');
const closeModal = document.querySelector('.close-modal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');

const modulesContent = {
    1: {
        title: 'Módulo 1: Introducción y Fundamentos',
        content: `
            <p><strong>En este módulo aprenderás:</strong></p>
            <ul>
                <li>Historia de la pasta italiana y tradición familiar</li>
                <li>Tipos de harina y su importancia en la pasta</li>
                <li>Ingredientes básicos: huevos, agua, sal, aceite</li>
                <li>Herramientas esenciales para comenzar</li>
                <li>Medidas y proporciones perfectas</li>
            </ul>
            <p><strong>Incluye:</strong> 3 videos + PDF descargable con tablas de conversión</p>
        `
    },
    2: {
        title: 'Módulo 2: Técnicas de Amasado',
        content: `
            <p><strong>En este módulo aprenderás:</strong></p>
            <ul>
                <li>Técnica de amasado tradicional a mano</li>
                <li>Cómo lograr la consistencia perfecta</li>
                <li>Uso de máquinas amasadoras (opcional)</li>
                <li>Tiempos de reposo y por qué son importantes</li>
                <li>Errores comunes y cómo evitarlos</li>
            </ul>
            <p><strong>Incluye:</strong> 4 videos demostrativos paso a paso</p>
        `
    },
    3: {
        title: 'Módulo 3: Pastas Largas',
        content: `
            <p><strong>En este módulo aprenderás:</strong></p>
            <ul>
                <li>Espaguetis, fetuccine y tagliatelle</li>
                <li>Técnicas de estirado con palote</li>
                <li>Uso de máquina laminadora</li>
                <li>Corte perfecto y uniforme</li>
                <li>Secado y conservación</li>
            </ul>
            <p><strong>Incluye:</strong> 5 videos + 8 recetas de salsas tradicionales</p>
        `
    },
    4: {
        title: 'Módulo 4: Pastas Rellenas',
        content: `
            <p><strong>En este módulo aprenderás:</strong></p>
            <ul>
                <li>Ravioles: técnica de armado y sellado</li>
                <li>Tortellini y cappelletti</li>
                <li>Rellenos tradicionales: ricota, carne, espinaca</li>
                <li>Agnolotti y sorrentinos</li>
                <li>Conservación y congelado correcto</li>
            </ul>
            <p><strong>Incluye:</strong> 6 videos + 12 recetas de rellenos</p>
        `
    },
    5: {
        title: 'Módulo 5: Pastas Especiales',
        content: `
            <p><strong>En este módulo aprenderás:</strong></p>
            <ul>
                <li>Ñoquis de papa perfectos</li>
                <li>Pastas de colores (espinaca, remolacha, tinta de calamar)</li>
                <li>Lasañas: armado en capas</li>
                <li>Canelones tradicionales</li>
                <li>Pastas sin gluten (alternativas)</li>
            </ul>
            <p><strong>Incluye:</strong> 5 videos + recetario especial</p>
        `
    },
    6: {
        title: 'Módulo 6: Emprende tu Negocio',
        content: `
            <p><strong>En este módulo aprenderás:</strong></p>
            <ul>
                <li>Cálculo de costos y fijación de precios</li>
                <li>Estrategias de marketing digital</li>
                <li>Packaging y presentación profesional</li>
                <li>Cómo conseguir tus primeros clientes</li>
                <li>Gestión de pedidos y entregas</li>
                <li>Escalabilidad: de hobby a negocio rentable</li>
            </ul>
            <p><strong>Incluye:</strong> 4 videos + planilla de costos + guía de Instagram</p>
        `
    }
};

moduleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const moduleNum = btn.getAttribute('data-module');
        const module = modulesContent[moduleNum];
        modalTitle.textContent = module.title;
        modalBody.innerHTML = module.content;
        modal.style.display = 'block';
    });
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Acordeón FAQ
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        const isActive = item.classList.contains('active');
        
        // Cerrar todos los items
        document.querySelectorAll('.accordion-item').forEach(i => {
            i.classList.remove('active');
        });
        
        // Abrir el clickeado si no estaba activo
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Validación y envío del formulario
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    
    if (nombre === '' || email === '' || mensaje === '') {
        alert('Por favor completá todos los campos');
        return;
    }
    
    if (!validateEmail(email)) {
        alert('Por favor ingresá un email válido');
        return;
    }
    
    // Aquí iría la lógica de envío real
    alert('¡Gracias por tu consulta! Te responderemos pronto.');
    contactForm.reset();
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Animación de scroll: fade in elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Agregar clase fade-in a elementos que queremos animar
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.emprende-content, .emprende-image, .nosotros-content, .nosotros-image, .contact-form, .social-links');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});