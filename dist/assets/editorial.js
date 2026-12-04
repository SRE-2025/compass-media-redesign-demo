// Keep the poster and a single, readable control until visitors choose to play.
for (const screen of document.querySelectorAll('[data-shoot]')) {
  const video = screen.querySelector('video');
  const play = screen.querySelector('button');
  if (!video.canPlayType('video/mp4')) continue;

  const showPosterButton = () => {
    video.controls = false;
    play.hidden = false;
  };
  showPosterButton();
  play.addEventListener('click', async () => {
    video.controls = true;
    play.hidden = true;
    try {
      await video.play();
      video.focus();
    } catch {
      video.controls = true;
      video.focus();
    }
  });
  video.addEventListener('ended', () => {
    const restoreFocus = document.activeElement === video;
    video.load();
    showPosterButton();
    if (restoreFocus) play.focus();
  });
}

// Let visitors start each film and keep only one playing at a time.
const films = [...document.querySelectorAll('video')];
for (const film of films) {
  film.addEventListener('play', () => {
    for (const other of films) {
      if (other !== film) other.pause();
    }
  });
}
