import { renderServices } from './components/serviceCard.js';
import { renderProjects } from './components/projectShowcase.js';
import { renderProcess } from './components/processStep.js';
import { renderTechnologies } from './components/techCard.js';
import { renderTeam } from './components/teamCard.js';
import { initServiceCarousel } from './features/serviceCarousel.js';
import { initContactForm } from './features/contactForm.js';

renderServices();
renderProjects();
renderProcess();
renderTechnologies();
renderTeam();
initServiceCarousel();
initContactForm();
