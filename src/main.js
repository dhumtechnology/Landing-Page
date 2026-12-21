import { renderServices } from './components/serviceCard.js';
import { initMobileMenu } from './features/mobileMenu.js';
import { initContactForm } from './features/contactForm.js';

function setYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

renderServices();
initMobileMenu();
initContactForm();
setYear();
