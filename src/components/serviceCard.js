import { services } from '../data/services.js';

export function renderServices() {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  grid.innerHTML = services
    .map(
      (service) => `
        <article class="service-card" tabindex="0">
          <div class="service-card-media">
            <img src="${service.image}" alt="" />
          </div>
          <div class="service-card-body">
            <h3 class="service-card-title">
              <img src="${service.icon}" alt="" width="22.3125" height="22.3125" />
              ${service.title}
            </h3>
            <p class="service-card-copy">${service.description}</p>
          </div>
        </article>
      `
    )
    .join('');
}
