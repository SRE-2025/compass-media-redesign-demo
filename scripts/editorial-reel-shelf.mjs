function escape(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

export function renderReelShelf({ es, assets, reels, showIndex = true }) {
  const heading = es ? 'Desde el estudio.' : 'From the studio.';
  const clips = reels.map(([file, slug, label, description]) => {
    const landscape = file === 'studio-on-location';
    const poster = escape(assets + file + (landscape || file === 'agency-opening-set' ? '.webp' : '.jpg'));
    const source = escape(assets + file + (file === 'reel-strategy' ? '.mp4?v=2' : '.mp4'));
    const title = escape(label);
    return `<li class="shelf-item">
      <figure>
        <div class="shelf-frame${landscape ? ' shelf-landscape' : ''}" data-shoot>
          <video controls playsinline preload="none" poster="${poster}" aria-label="${title}" aria-describedby="shelf-${escape(file)}-description"><source src="${source}" type="video/mp4"></video>
          <button hidden type="button" class="shelf-play" aria-label="${es ? 'Reproducir' : 'Play'} · ${title}"><span aria-hidden="true"></span></button>
        </div>
        <p class="shelf-sr" id="shelf-${escape(file)}-description">${escape(description)}</p>
        <figcaption><a href="${escape(slug)}.html">${title}</a></figcaption>
      </figure>
    </li>`;
  }).join('');

  return `<section id="studio-reels" class="studio-reel-shelf" aria-labelledby="shelf-heading" data-reel-shelf>
    <div class="shelf-inner">
      <div class="shelf-head">
        <div class="shelf-intro"><h2 id="shelf-heading">${heading}</h2>
        <p>${es ? 'Mira al equipo en pleno rodaje, un anuncio de Compass y el testimonio de una clienta.' : 'Go behind the camera, watch a finished social spot and meet a client in her own words.'}</p>${showIndex ? `
        <a class="shelf-portfolio" href="films.html">${es ? 'Ver todos los videos' : 'All studio films'}</a>` : ''}</div>
        <div class="shelf-arrows" hidden>
          <button type="button" data-direction="-1" aria-controls="shelf-films" aria-label="${es ? 'Video anterior' : 'Previous reel'}"><span aria-hidden="true">←</span></button>
          <button type="button" data-direction="1" aria-controls="shelf-films" aria-label="${es ? 'Siguiente video' : 'Next reel'}"><span aria-hidden="true">→</span></button>
        </div>
      </div>
      <ul id="shelf-films" class="shelf-films" tabindex="0" aria-label="${es ? 'Galería de videos' : 'Film gallery'}">${clips}</ul>
    </div>
  </section>`;
}
