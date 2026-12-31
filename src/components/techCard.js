import { technologies } from '../data/technologies.js';

function techMarkup(items) {
  return items
    .map(
      (tech) => `
        <article class="tech-card">
          <img src="${tech.logo}" alt="" />
          <span>${tech.name}</span>
        </article>
      `
    )
    .join('');
}

export function renderTechnologies() {
  const grid = document.getElementById('tech-grid');
  if (!grid) return;

  grid.innerHTML = `${techMarkup(technologies)}${techMarkup(technologies)}`;
}
