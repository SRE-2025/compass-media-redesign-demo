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
  const lang = es ? 'es' : 'en';
  return `<div class="ed-edition" lang="${lang}">
    <section class="ed-wrap ed-mast" aria-labelledby="edition-title">
      <div class="ed-title"><p class="ed-kicker">${es ? 'Conceptos independientes de campaña' : 'Independent campaign concepts'}</p>
      <h1 id="edition-title">${es ? 'Edición <em>Austin.</em>' : 'The Austin <em>edit.</em>'}</h1></div>
      <div class="ed-deck"><p>${es ? 'Compass Media es una agencia de Austin que diseña marcas y produce videos y campañas para redes. Esta edición imagina seis marcas conocidas en nuestra ciudad.' : 'Compass Media is an Austin agency for brand design, film and social campaigns. This edition imagines six familiar brands in our city.'}</p>
      ${linkToIndex(es)}</div>
    </section>${ticker(es)}
    <section class="ed-wrap ed-feature" aria-label="${es ? 'Conceptos destacados' : 'Featured concepts'}">
      <div class="ed-spread">${edition.slice(0,2).map((item, i) => projectCard(item, es, assets, i === 0)).join('')}</div>
    </section>
    ${shelf}
  </div>`;
}

export function renderEditionWork({ es, assets }) {
  return `<div class="ed-edition"><header class="ed-wrap ed-mast ed-work-mast">
    <div class="ed-title"><p class="ed-kicker">${es ? 'Portafolio de Compass Media' : 'Compass Media portfolio'}</p>
    <h1>${es ? 'Seis <em>conceptos.</em>' : 'Six <em>concepts.</em>'}</h1></div>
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
