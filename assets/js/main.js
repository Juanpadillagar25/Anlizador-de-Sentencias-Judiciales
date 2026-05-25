/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
const backTop = document.getElementById('back-top');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 60;
  navbar.classList.toggle('scrolled', scrolled);
  backTop.classList.toggle('visible', window.scrollY > 400);
});

backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ===== MOBILE MENU ===== */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileClose = document.getElementById('mobile-close');

hamburger.addEventListener('click', () => mobileMenu.classList.add('open'));
mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ===== SCROLL REVEAL ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ===== MULTI-STEP FORM ===== */
let currentStep = 0;
const panels = document.querySelectorAll('.form-panel');
const stepBars = document.querySelectorAll('.form-step');
const stepLabelEl = document.getElementById('step-label');

const stepLabels = ['Tu información', 'Motivo de contacto', 'Mensaje'];

function updateForm() {
  panels.forEach((p, i) => p.classList.toggle('active', i === currentStep));
  stepBars.forEach((b, i) => {
    b.classList.remove('active', 'done');
    if (i === currentStep) b.classList.add('active');
    if (i < currentStep) b.classList.add('done');
  });
  if (stepLabelEl) stepLabelEl.textContent = `Paso ${currentStep + 1} de 3 — ${stepLabels[currentStep]}`;
}

document.querySelectorAll('.btn-next').forEach(btn => {
  btn.addEventListener('click', () => {
    if (validateStep()) {
      currentStep = Math.min(currentStep + 1, panels.length - 1);
      updateForm();
    }
  });
});

document.querySelectorAll('.btn-prev').forEach(btn => {
  btn.addEventListener('click', () => {
    currentStep = Math.max(currentStep - 1, 0);
    updateForm();
  });
});

function validateStep() {
  const panel = panels[currentStep];
  const inputs = panel.querySelectorAll('input[required], textarea[required], select[required]');
  let valid = true;
  inputs.forEach(input => {
    input.style.borderColor = input.value.trim() ? '' : '#e53e3e';
    if (!input.value.trim()) valid = false;
  });
  return valid;
}

/* ===== FORM SUBMIT ===== */
const form = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateStep()) return;
    form.querySelector('.form-steps').style.display = 'none';
    form.querySelectorAll('.form-panel').forEach(p => p.style.display = 'none');
    form.querySelector('.form-actions-final').style.display = 'none';
    formSuccess.classList.add('show');
  });
}

/* ===== SMOOTH NAV ACTIVE ===== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link[data-section]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.style.color = l.dataset.section === e.target.id ? '#c8b882' : '');
    }
  });
}, { threshold: 0.3 });

sections.forEach(s => sectionObserver.observe(s));

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1500;
  const step = Math.ceil(target / (duration / 16));
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = start + suffix;
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      animateCounter(el, parseInt(el.dataset.target), el.dataset.suffix || '');
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));
