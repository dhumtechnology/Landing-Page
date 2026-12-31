import { team } from '../data/team.js';

export function renderTeam() {
  const grid = document.getElementById('team-grid');
  if (!grid) return;

  grid.innerHTML = team
    .map(
      (member) => `
        <article class="team-card" tabindex="0">
          <div class="team-card-photo">
            <img src="${member.photo}" alt="${member.name}" />
            <p class="team-card-bio">${member.bio}</p>
          </div>
          <p class="team-card-name">${member.name}</p>
        </article>
      `
    )
    .join('');
}
