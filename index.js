// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('nav--open');
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Appointment form validation and modal
const form = document.getElementById('appointment-form');
const modal = document.getElementById('booking-modal');
const closeModalBtn = document.getElementById('close-modal');

const setError = (name, msg) => {
  const el = document.querySelector(`[data-error-for="${name}"]`);
  if (el) el.textContent = msg || '';
};

const validators = {
  name: (v) => v.trim().length >= 3 || 'Enter your full name (min 3 chars).',
  phone: (v) => /^[6-9]\d{9}$/.test(v) || 'Enter a valid 10-digit Indian mobile number.',
  email: (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address.',
  service: (v) => !!v || 'Please select a service.',
  date: (v) => {
    if (!v) return 'Please select a date.';
    const chosen = new Date(v);
    const today = new Date(); today.setHours(0,0,0,0);
    return chosen >= today || 'Choose today or a future date.';
  },
  time: (v) => !!v || 'Please select a time.',
};

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;

    ['name','phone','email','service','date','time'].forEach((field) => {
      const input = form.querySelector(`[name="${field}"]`);
      const value = input ? input.value : '';
      const res = validators[field](value);
      if (res !== true) { setError(field, res); ok = false; } else { setError(field, ''); }
    });

    if (!ok) return;

    // Simulate submission
    setTimeout(() => {
      if (modal && typeof modal.showModal === 'function') modal.showModal();
      form.reset();
    }, 300);
  });
}

if (closeModalBtn && modal) {
  closeModalBtn.addEventListener('click', () => modal.close());
}

// Quick booking from doctor cards
document.querySelectorAll('[data-doctor]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const doctor = btn.getAttribute('data-doctor');
    const serviceSelect = document.getElementById('service');
    if (serviceSelect) {
      // Basic mapping (customize as needed)
      const map = {
        'Aditi Kumar': 'General medicine',
        'Rohan Mehta': 'Dental care',
        'Neha Singh': 'Eye clinic',
      };
      const service = map[doctor] || '';
      serviceSelect.value = service;
      window.location.hash = '#appointment';
      serviceSelect.focus();
    }
  });
});