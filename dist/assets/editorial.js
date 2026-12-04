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


// Scene times come from the studio spot embedded directly above the shot list.
const sceneList = document.querySelector('[data-scene-list]');
if (sceneList) {
  const video = document.querySelector('.film-detail video');
  let requestedTime = null;
  function seekToRequestedScene() {
    if (requestedTime !== null && video.readyState >= 1) {
      video.currentTime = requestedTime;
      requestedTime = null;
    }
  }
  for (const cue of sceneList.querySelectorAll('[data-cue]')) {
    cue.hidden = false;
    cue.addEventListener('click', () => {
      requestedTime = Number(cue.dataset.cue);
      video.controls = true;
      video.focus();
      video.scrollIntoView({ block: 'center' });
      // A cold-load player can reset an early seek when it starts decoding.
      video.play().then(seekToRequestedScene).catch(() => {
        if (video.readyState >= 1) seekToRequestedScene();
        else video.addEventListener('loadedmetadata', seekToRequestedScene, { once: true });
      });
    });
  }
}
