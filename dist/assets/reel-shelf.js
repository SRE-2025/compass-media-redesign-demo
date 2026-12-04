for (const shelf of document.querySelectorAll('[data-reel-shelf]')) {
  const rail = shelf.querySelector('.shelf-films');
  const controls = shelf.querySelector('.shelf-arrows');
  const buttons = [...controls.querySelectorAll('button')];
  const items = [...rail.children];
  if (items.length < 2) continue;

  const limit = () => rail.scrollWidth - rail.clientWidth;
  const stops = () => {
    const start = items[0].getBoundingClientRect().left;
    return items.map(item => Math.min(limit(), item.getBoundingClientRect().left - start));
  };
  const update = () => {
    controls.hidden = limit() < 2;
    buttons[0].setAttribute('aria-disabled', rail.scrollLeft <= 2 ? 'true' : 'false');
    buttons[1].setAttribute('aria-disabled', rail.scrollLeft >= limit() - 2 ? 'true' : 'false');
  };
  const move = destination => {
    rail.scrollTo({ left: destination, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  const advance = direction => {
    const positions = stops();
    const next = direction < 0
      ? positions.reverse().find(stop => stop < rail.scrollLeft - 2)
      : positions.find(stop => stop > rail.scrollLeft + 2);
    if (next !== undefined) move(next);
  };
  for (const button of buttons) {
    button.addEventListener('click', () => advance(Number(button.dataset.direction)));
  }
  rail.addEventListener('keydown', event => {
    if (event.target !== rail) return;
    switch (event.key) {
      case 'ArrowLeft': advance(-1); break;
      case 'ArrowRight': advance(1); break;
      case 'Home': move(0); break;
      case 'End': move(limit()); break;
      default: return;
    }
    event.preventDefault();
  });
  shelf.dataset.enhanced = '';
  rail.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}
