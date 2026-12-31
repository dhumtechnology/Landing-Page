import arrowIcon from '../assets/icons/arrow.svg';
import { processSteps } from '../data/process.js';

export function renderProcess() {
  const list = document.getElementById('process-list');
  if (!list) return;

  list.innerHTML = processSteps
    .map((item, index) => {
      const arrow =
        index < processSteps.length - 1
          ? `<img class="process-arrow" src="${arrowIcon}" alt="" width="11.9392" height="18.2553" />`
          : '';
      return `
        <li class="process-step${index === 0 ? ' is-active' : ''}">
          <div class="process-index">
            <span>
              ${item.step}
              <strong>${item.title}</strong>
              <em>${item.description}</em>
            </span>
          </div>
          <div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
          </div>
          ${arrow}
        </li>
      `;
    })
    .join('');
}
