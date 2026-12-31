export function initServiceCarousel() {
  const track = document.getElementById('services-grid');
  const prev = document.querySelector('[data-carousel-prev]');
  const next = document.querySelector('[data-carousel-next]');
  if (!track || !prev || !next) return;

  let index = 0;

  function visibleCount() {
    if (!window.matchMedia('(min-width: 768px)').matches) return 1;
    const viewport = track.parentElement?.getBoundingClientRect().width ?? 0;
    const card = track.children[0];
    if (!card) return 1;
    const cardWidth = card.getBoundingClientRect().width + 18;
    return Math.max(1, Math.floor((viewport + 18) / cardWidth));
  }

  function maxIndex() {
    return Math.max(0, track.children.length - visibleCount());
  }

  function update() {
    if (!window.matchMedia('(min-width: 768px)').matches) {
      track.style.transform = '';
      return;
    }

    const card = track.children[0];
    if (!card) return;
    const gap = 18;
    const offset = index * (card.getBoundingClientRect().width + gap);
    track.style.transform = `translateX(-${offset}px)`;
  }

  prev.addEventListener('click', () => {
    index = index <= 0 ? maxIndex() : index - 1;
    update();
  });

  next.addEventListener('click', () => {
    index = index >= maxIndex() ? 0 : index + 1;
    update();
  });

  window.addEventListener('resize', () => {
    index = Math.min(index, maxIndex());
    update();
  });
}
