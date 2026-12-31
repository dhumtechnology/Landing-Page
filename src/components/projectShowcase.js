import { projects } from '../data/projects.js';

export function renderProjects() {
  const list = document.getElementById('projects-list');
  const desktop = document.getElementById('projects-desktop');
  if (!list || !desktop) return;

  list.innerHTML = projects
    .map((project) => {
      const wordmark = project.wordmark
        ? `<p class="project-card-wordmark">${project.wordmark}</p>`
        : '';
      return `
        <article class="project-card">
          <img src="${project.logo}" alt="${project.logoAlt}" />
          ${wordmark}
        </article>
      `;
    })
    .join('');

  const [moto, nenes] = projects;
  desktop.innerHTML = `
    <img class="project-logo-moto" src="${moto.logo}" alt="${moto.logoAlt}" />
    <div class="project-nenes">
      <img src="${nenes.logo}" alt="${nenes.logoAlt}" />
      <p>${nenes.wordmark}</p>
    </div>
  `;
}
