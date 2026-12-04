// The native scroll area also supports touch, keyboard and JavaScript-free navigation.
const strip = document.querySelector('[data-brand-strip]');
if (strip) {
  const viewport = strip.querySelector('.ed-ticker-window');
  const track = strip.querySelector('.ed-ticker-track');
  const list = track.querySelector('ul');
  const control = strip.querySelector('.ed-motion');
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const copy = list.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  copy.querySelectorAll('a').forEach(link => { link.tabIndex = -1; });
  track.append(copy);
  strip.setAttribute('data-animated', '');

  let paused = preference.matches;
  let hovering = false;
  let inView = true;
  let frame = 0;
  let lastTime = null;
  let position = viewport.scrollLeft;
  let loopWidth = 0;

  function advance(time) {
    if (lastTime !== null) {
      position += Math.min(time - lastTime, 60) * .032;
      if (position >= loopWidth) position %= loopWidth;
      viewport.scrollLeft = position;
    }
    lastTime = time;
    frame = requestAnimationFrame(advance);
  }

  function updateMotion() {
    cancelAnimationFrame(frame);
    lastTime = null;
    position = viewport.scrollLeft;
    if (loopWidth > 0 && !paused && !hovering && inView && !document.hidden && !viewport.contains(document.activeElement)) {
      frame = requestAnimationFrame(advance);
    }
  }

  function measure() {
    for (const row of track.children) {
      row.style.minWidth = viewport.clientWidth + 'px';
      row.style.justifyContent = 'space-around';
    }
    loopWidth = list.getBoundingClientRect().width;
    updateMotion();
  }

  function setPaused(value, staticList = false) {
    paused = value;
    strip.toggleAttribute('data-static', staticList);
    control.toggleAttribute('data-paused', value);
    control.setAttribute('aria-label', value ? control.dataset.play : control.dataset.pause);
    updateMotion();
  }

  measure();
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(viewport);
  document.fonts?.ready.then(measure);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateMotion();
    }).observe(strip);
  }
  setPaused(paused, preference.matches);
  control.hidden = false;
  control.addEventListener('click', () => setPaused(!paused, !paused && preference.matches));
  preference.addEventListener('change', event => setPaused(event.matches, event.matches));
  viewport.addEventListener('pointerenter', () => { hovering = true; updateMotion(); });
  viewport.addEventListener('pointerleave', () => { hovering = false; updateMotion(); });
  viewport.addEventListener('focusin', updateMotion);
  viewport.addEventListener('focusout', () => queueMicrotask(updateMotion));
  document.addEventListener('visibilitychange', updateMotion);
}
