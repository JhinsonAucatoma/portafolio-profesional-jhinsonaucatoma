/**
 * Lógica interactiva, accesible y ligera (sin dependencias externas)
 * Portafolio: Jhinson Stalyn Aucatoma Celorio
 */

document.addEventListener('DOMContentLoaded', () => {
  initDynamicYear();
  initMobileNavigation();
  initAccessibilityFontToggle();
  initAccessibleSlider();
  initScrollReveal();
  initContactForm();
});

/**
 * 1. Año dinámico en el pie de página
 */
function initDynamicYear() {
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

/**
 * 2. Menú de navegación responsivo con estados ARIA
 */
function initMobileNavigation() {
  const toggleBtn = document.querySelector('.nav__toggle');
  const navMenu = document.getElementById('nav-menu');
  if (!toggleBtn || !navMenu) return;

  const navLinks = navMenu.querySelectorAll('.nav__link');

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    toggleBtn.setAttribute('aria-label', isExpanded ? 'Abrir menú de navegación' : 'Cerrar menú de navegación');
    navMenu.classList.toggle('is-open');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/**
 * 3. Control de ampliación tipográfica para usuarios con baja visión
 */
function initAccessibilityFontToggle() {
  const fontBtn = document.getElementById('btn-font-scale');
  if (!fontBtn) return;

  const savedPreference = localStorage.getItem('a11y-large-text') === 'true';
  if (savedPreference) {
    document.documentElement.classList.add('is-large-text');
    fontBtn.setAttribute('aria-pressed', 'true');
  }

  fontBtn.addEventListener('click', () => {
    const isActive = document.documentElement.classList.toggle('is-large-text');
    fontBtn.setAttribute('aria-pressed', String(isActive));
    localStorage.setItem('a11y-large-text', String(isActive));
  });
}

/**
 * 4. Slider principal 21:9 con soporte de teclado y lectores de pantalla
 */
function initAccessibleSlider() {
  const slides = Array.from(document.querySelectorAll('.slider__slide'));
  const dots = Array.from(document.querySelectorAll('.slider__dot'));
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');

  if (!slides.length || !prevBtn || !nextBtn) return;

  let currentIndex = 0;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      const isCurrent = i === currentIndex;
      slide.hidden = !isCurrent;
      slide.classList.toggle('slider__slide--active', isCurrent);
    });

    dots.forEach((dot, i) => {
      const isCurrent = i === currentIndex;
      dot.classList.toggle('slider__dot--active', isCurrent);
      dot.setAttribute('aria-selected', String(isCurrent));
    });
  }

  prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => showSlide(index));
  });

  // Navegación con flechas del teclado cuando el foco está en los controles del slider
  const sliderRegion = document.querySelector('.slider');
  if (sliderRegion) {
    sliderRegion.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        showSlide(currentIndex - 1);
      } else if (event.key === 'ArrowRight') {
        showSlide(currentIndex + 1);
      }
    });
  }
}

/**
 * 5. Animaciones de entrada ligeras mediante IntersectionObserver (sin bloquear el hilo principal)
 */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * 6. Validación accesible del formulario de contacto
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  if (!form || !statusEl) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      statusEl.textContent = 'Por favor, completa todos los campos obligatorios marcados con *.';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      statusEl.textContent = 'Ingresa un correo electrónico válido.';
      form.email.focus();
      return;
    }

    statusEl.textContent = `Gracias, ${name}. Tu mensaje ha sido validado y está listo para enviarse.`;
    form.reset();
  });
}