// Let visitors start each film and keep only one playing at a time.
const films = [...document.querySelectorAll('video')];
for (const film of films) {
  film.addEventListener('play', () => {
    for (const other of films) {
      if (other !== film) other.pause();
    }
  });
}
