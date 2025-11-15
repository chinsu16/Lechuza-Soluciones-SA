/* LECHUZA SOLUCIONES S.A - JAVASCRIPT */

console.log(' Script cargado correctamente');

// VARIABLES GLOBALES 
let isMenuOpen = false;
let currentSlideIndex = 0;

// INICIALIZACIÓN 
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

function init() {
  console.log('✅ DOM cargado, inicializando...');
  initMobileMenu();
  initCarousel();
  initSmoothScroll();
  initFormValidation();
  initGalleryFilters();
  initDropdownMenu();
}

// MENÚ MÓVIL HAMBURGUESA 
function initMobileMenu() {
  console.log(' Inicializando menú móvil...');
  
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (!menuToggle || !navMenu) {
    console.log(' Elementos del menú no encontrados');
    return;
  }

  console.log(' Elementos del menú encontrados');

  // Crear overlay
  let overlay = document.querySelector('.overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'overlay';
    document.body.appendChild(overlay);
    console.log(' Overlay creado');
  }

  // EVENT LISTENER PARA EL BOTÓN HAMBURGUESA
  menuToggle.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    
    isMenuOpen = !isMenuOpen;
    console.log(' Click en menú hamburguesa - Estado:', isMenuOpen ? 'ABIERTO' : 'CERRADO');
    
    if (isMenuOpen) {
      // ABRIR MENÚ
      menuToggle.classList.add('active');
      navMenu.classList.add('active');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      console.log('✅ Menú ABIERTO');
    } else {
      // CERRAR MENÚ
      menuToggle.classList.remove('active');
      navMenu.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
      console.log('✅ Menú CERRADO');
    }
  });

  // Click en overlay cierra el menú
  overlay.addEventListener('click', function() {
    if (isMenuOpen) {
      console.log('🔲 Click en overlay - cerrando menú');
      menuToggle.click();
    }
  });

  // Manejar dropdown en móvil
  const dropdown = document.querySelector('.dropdown');
  if (dropdown) {
    const dropdownLink = dropdown.querySelector('.nav-link');
    if (dropdownLink) {
      dropdownLink.addEventListener('click', function(e) {
        if (window.innerWidth <= 968) {
          e.preventDefault();
          dropdown.classList.toggle('active');
          const isOpen = dropdown.classList.contains('active');
          console.log('📋 Dropdown:', isOpen ? 'ABIERTO' : 'CERRADO');
        }
      });
    }
  }

  // Cerrar menú al hacer click en enlaces del dropdown
  const dropdownLinks = document.querySelectorAll('.dropdown-menu a');
  dropdownLinks.forEach(link => {
    link.addEventListener('click', function() {
      if (window.innerWidth <= 968 && isMenuOpen) {
        setTimeout(() => menuToggle.click(), 200);
      }
    });
  });

  // Cerrar menú al hacer click en otros enlaces
  const navLinks = document.querySelectorAll('.nav-link:not(.dropdown .nav-link)');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      if (window.innerWidth <= 968 && isMenuOpen) {
        setTimeout(() => menuToggle.click(), 200);
      }
    });
  });

  console.log(' Menú móvil inicializado correctamente');
}

// DROPDOWN MENÚ (ESCRITORIO) 
function initDropdownMenu() {
  const dropdown = document.querySelector('.dropdown');
  const dropdownMenu = document.querySelector('.dropdown-menu');
  
  if (!dropdown || !dropdownMenu) return;

  let timeoutId;
  
  dropdown.addEventListener('mouseenter', function() {
    if (window.innerWidth > 968) {
      clearTimeout(timeoutId);
      dropdownMenu.style.opacity = '1';
      dropdownMenu.style.visibility = 'visible';
      dropdownMenu.style.transform = 'translateY(0)';
    }
  });
  
  dropdown.addEventListener('mouseleave', function() {
    if (window.innerWidth > 968) {
      timeoutId = setTimeout(function() {
        dropdownMenu.style.opacity = '0';
        dropdownMenu.style.visibility = 'hidden';
        dropdownMenu.style.transform = 'translateY(-10px)';
      }, 200);
    }
  });
}


//  SCROLL SUAVE 
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
        const targetPosition = target.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// VALIDACIÓN DE FORMULARIO
function initFormValidation() {
  const form = document.querySelector('#formulario-contacto');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const telefono = document.getElementById('telefono')?.value.trim();
    const servicio = document.getElementById('servicio')?.value;
    const mensaje = document.getElementById('mensaje')?.value.trim();
    
    let errores = [];
    
    if (!nombre || nombre.length < 3) {
      errores.push('Por favor ingrese un nombre válido');
    }
    
    if (!email || !validarEmail(email)) {
      errores.push('Por favor ingrese un email válido');
    }
    
    if (!telefono || telefono.length < 8) {
      errores.push('Por favor ingrese un teléfono válido');
    }
    
    if (!servicio) {
      errores.push('Por favor seleccione un servicio');
    }
    
    if (!mensaje || mensaje.length < 10) {
      errores.push('Por favor ingrese un mensaje de al menos 10 caracteres');
    }
    
    if (errores.length > 0) {
      alert(errores.join('\n'));
    } else {
      alert('¡Gracias por contactarnos! En breve nos comunicaremos con usted.');
      form.reset();
    }
  });
}

function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// FILTROS DE GALERÍA
function initGalleryFilters() {
  const filterButtons = document.querySelectorAll('.filtro-btn');
  const categorySections = document.querySelectorAll('[data-category]');
  
  if (filterButtons.length === 0) return;
  
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      const filter = this.getAttribute('data-filter');
      
      filterButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      
      categorySections.forEach(section => {
        const category = section.getAttribute('data-category');
        
        if (filter === 'todos' || filter === category) {
          section.style.display = 'block';
          setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
          }, 10);
        } else {
          section.style.opacity = '0';
          section.style.transform = 'translateY(20px)';
          setTimeout(() => {
            section.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

// ANIMACIONES AL HACER SCROLL
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in-up');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  const animatedElements = document.querySelectorAll('.servicio-card, .valor-card, .testimonio-card, .galeria-item');
  animatedElements.forEach(el => observer.observe(el));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initScrollAnimations);
} else {
  initScrollAnimations();
}

// HEADER STICKY
window.addEventListener('scroll', function() {
  const header = document.querySelector('.header');
  if (header) {
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
      header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
  }
});

// BOTÓN CTA FLOTANTE 
let lastScrollTop = 0;
window.addEventListener('scroll', function() {
  const ctaFlotante = document.querySelector('.cta-flotante');
  if (!ctaFlotante) return;
  
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  if (scrollTop > lastScrollTop && scrollTop > 300) {
    ctaFlotante.style.transform = 'translateY(150px)';
  } else {
    ctaFlotante.style.transform = 'translateY(0)';
  }
  
  lastScrollTop = scrollTop;
});
