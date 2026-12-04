import { concepts, renderTorchysCover } from './editorial-concepts.mjs';
import { additionalConcepts, renderAdditionalCover } from './editorial-additional.mjs';

export const edition = [...concepts, ...additionalConcepts];

function escape(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
}

function linkToIndex(es) {
  return `<a class="ed-index-link" href="work.html">${es ? 'Explora los seis conceptos' : 'Explore all six concepts'} <span aria-hidden="true">↗</span></a>`;
}

function ticker(es) {
  const names = ['concept-gucci', 'concept-amazon', 'concept-time', 'concept-whole-foods', 'concept-mcdonalds', 'concept-torchys'];
  const list = names.map(slug => {
    const item = edition.find(entry => entry.slug === slug);
    return `<li><a href="${item.slug}.html">${escape(item.brand)}</a></li>`;
  }).join('');
  return `<div class="ed-ticker" data-brand-strip>
    <div class="ed-ticker-inner">
      <div class="ed-ticker-label" id="concept-brands">${es ? 'Marcas de los conceptos' : 'Concept brands'}</div>
      <nav class="ed-ticker-window" aria-labelledby="concept-brands"><div class="ed-ticker-track"><ul>${list}</ul></div></nav>
      <button class="ed-motion" type="button" hidden aria-label="${es ? 'Pausar el movimiento' : 'Pause scrolling'}"
        data-pause="${es ? 'Pausar el movimiento' : 'Pause scrolling'}" data-play="${es ? 'Reanudar el movimiento' : 'Resume scrolling'}"><span aria-hidden="true"></span></button>
    </div></div>`;
}

function projectCard(item, es, assets, priority = false) {
  const copy = item[es ? 'es' : 'en'];
  const visual = item.image
    ? `<img src="${assets}${item.image}" alt="${escape(copy.alt)}" width="1500" height="1000" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`
    : item.slug === 'concept-torchys' ? renderTorchysCover({ es }) : renderAdditionalCover({ concept: item, es });
  return `<article class="ed-project" data-project="${item.slug}">
    <a href="${item.slug}.html" aria-labelledby="card-${item.slug}">
      <div class="ed-project-meta"><p class="ed-brand">${escape(item.brand)}</p><p class="ed-category">${escape(copy.category)}</p></div>
      <div class="ed-art">${visual}</div>
      <div class="ed-credit"><div><h2 id="card-${item.slug}">${escape(copy.title)}<span class="ed-sr"> · ${escape(item.brand)}</span></h2></div><span class="ed-open" aria-hidden="true">↗</span></div>
    </a></article>`;
}

export function renderEditionHome({ es, assets, shelf }) {
  const t = (en, spanish) => es ? spanish : en;
  const featured = edition.filter(item => ['concept-gucci', 'concept-whole-foods'].includes(item.slug));
  return `<div class="ed-edition agency-home">
    <section class="agency-intro" aria-labelledby="agency-title">
      <div class="agency-intro-copy">
        <p class="agency-local">${t('Creative agency in Austin, Texas', 'Agencia creativa en Austin, Texas')}</p>
        <h1 id="agency-title">${t('Your brand,<br><em>on camera.</em>', 'Tu marca,<br><em>en cámara.</em>')}</h1>
        <p class="agency-lede">${t('From the shot list to your social feed, we produce the films, photography and ads for your next campaign.', 'Del guion de rodaje a tus redes, producimos los videos, las fotografías y los anuncios de tu próxima campaña.')}</p>
        <a class="agency-cta" href="services.html">${t('Explore our services', 'Explora nuestros servicios')}<span aria-hidden="true">↗</span></a>
      </div>
      <figure class="agency-clip" data-agency-clip>
        <video muted playsinline loop controls preload="none" poster="${assets}agency-opening.webp" aria-label="${t('Behind the camera with the Compass crew. Silent footage.', 'Detrás de la cámara con el equipo de Compass. Video sin sonido.')}"><source src="${assets}agency-opening.mp4" type="video/mp4"></video>
        <button type="button" class="agency-clip-control" hidden data-play="${t('Play film', 'Reproducir')}" data-pause="${t('Pause film', 'Pausar')}"><span aria-hidden="true">▷</span><span data-control-text>${t('Play film', 'Reproducir')}</span></button>
      </figure>
    </section>
    <nav class="home-services ed-wrap" aria-label="${t('Agency services','Servicios de la agencia')}">
      <a href="social-content.html">${t('Social media & content', 'Contenido y redes sociales')}<span aria-hidden="true">↗</span></a>
      <a href="brand-web.html">${t('Brand identity & websites', 'Identidad y diseño web')}<span aria-hidden="true">↗</span></a>
      <a href="ads-video.html">${t('Advertising & video', 'Publicidad y video')}<span aria-hidden="true">↗</span></a>
    </nav>
    ${shelf}
    <section class="home-concepts" aria-labelledby="concepts-title">
      <header class="ed-wrap home-concept-head"><div><p class="agency-local">${t('Independent campaign concepts', 'Conceptos de campaña independientes')}</p>
        <h2 id="concepts-title">${t('The Austin <em>edit.</em>', 'Edición <em>Austin.</em>')}</h2></div>
        <div><p>${t('Six imagined campaigns for familiar brands, from a boutique invitation to a recipe for the produce aisle.', 'Seis campañas imaginadas para marcas conocidas, desde una invitación de boutique hasta una receta para la sección de verduras.')}</p>${linkToIndex(es)}</div>
      </header>${ticker(es)}
      <div class="ed-wrap ed-feature"><div class="ed-spread">${featured.map(item => projectCard(item, es, assets)).join('')}</div></div>
    </section>
  </div>`;
}

export function renderEditionWork({ es, assets }) {
  return `<div class="ed-edition"><header class="ed-wrap ed-mast ed-work-mast">
    <div class="ed-title"><p class="ed-kicker">${es ? 'Portafolio de Compass Media' : 'Compass Media portfolio'}</p>
    <h1>${es ? 'Edición <em>Austin.</em>' : 'The Austin <em>edit.</em>'}</h1></div>
    <div class="ed-deck"><p>${es ? 'Seis propuestas independientes ambientadas en Austin. Abre una para explorar la pieza, desde la primera escena hasta el pedido en la ventanilla. Las marcas no encargaron estos proyectos.' : 'Six independent proposals set in Austin. Open one to explore the piece, from the first shot to the order window. These brands did not commission the projects.'}</p></div>
    </header><section class="ed-wrap ed-work-grid" aria-label="${es ? 'Portafolio de conceptos' : 'Concept portfolio'}">
    ${edition.map((item, i) => projectCard(item, es, assets, i === 0)).join('')}</section><div class="ed-wrap ed-work-film"><a class="ed-index-link" href="films.html">${es ? 'Ver los videos del estudio' : 'Watch films from the Compass studio'} <span aria-hidden="true">↗</span></a></div></div>`;
}

export function conceptNext(item, es) {
  const next = edition[(edition.indexOf(item) + 1) % edition.length];
  return `<nav class="ed-wrap ed-next" aria-label="${es ? 'Siguiente concepto' : 'Next concept'}">
    <p>${es ? 'Siguiente concepto' : 'Next concept'}</p>
    <a href="${next.slug}.html">${escape(next.brand)} <span aria-hidden="true">↗</span></a></nav>`;
}
