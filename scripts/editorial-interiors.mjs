import { services, serviceNames } from './editorial-content.mjs';
import { renderInquiry } from './editorial-inquiry.mjs';
import { renderServiceQuote } from './editorial-studio.mjs';

const serviceCopy = {
  en: {
    pageTitle: 'Creative services',
    intro: 'Need a new identity, a month of content or more inquiries? Our Austin team brings design, production and advertising together.',
    alt: 'A producer in a Compass shirt checks the shot beside a camera operator and studio light.',
    film: 'Watch the Compass agency spot',
    items: {
      'social-content': {
        title: 'Social & content',
        body: 'We build a publishing calendar around your launches and events, then shoot the stills and short videos your channels need.',
        concept: ['concept-amazon', 'A film script for Amazon'],
      },
      'brand-web': {
        title: 'Brand & web',
        body: 'We design logos, choose type and color, and bring the identity into the places customers use it, from a printed menu to a mobile website.',
        concept: ['concept-torchys', 'A menu for Torchy’s Tacos'],
      },
      'ads-video': {
        title: 'Campaigns & growth',
        body: 'We plan the audience and budget, build Google and Meta ads and design the page people reach when they click.',
        concept: ['concept-whole-foods', 'A recipe card for Whole Foods Market'],
      },
    },
  },
  es: {
    pageTitle: 'Servicios creativos',
    intro: '¿Necesitas renovar tu marca, planear un mes de contenido o recibir más consultas? Nuestro equipo en Austin reúne diseño, producción y publicidad.',
    alt: 'Una productora con la camiseta de Compass revisa una toma junto al camarógrafo y una luz de estudio.',
    film: 'Ver el anuncio de Compass',
    items: {
      'social-content': {
        title: 'Redes y contenido',
        body: 'Creamos el calendario de publicaciones a partir de tus lanzamientos y eventos. Después producimos las fotos y los videos cortos que necesita cada canal.',
        concept: ['concept-amazon', 'Un guion de video para Amazon'],
      },
      'brand-web': {
        title: 'Marca y sitios web',
        body: 'Diseñamos el logotipo y elegimos la tipografía y los colores. Luego llevamos esa identidad a donde la ven tus clientes, desde un menú impreso hasta un sitio móvil.',
        concept: ['concept-torchys', 'Un menú para Torchy’s Tacos'],
      },
      'ads-video': {
        title: 'Campañas y crecimiento',
        body: 'Definimos el público y el presupuesto, creamos los anuncios en Google y Meta y diseñamos la página a la que llega la gente al hacer clic.',
        concept: ['concept-whole-foods', 'Una tarjeta de recetas para Whole Foods Market'],
      },
    },
  },
};

const studioCopy = {
  en: {
    title: 'Meet Compass.',
    intro: 'We’re a women-led creative agency founded in Austin in 2017. We design brands, produce content and manage digital advertising.',
    nancy: 'Co-founder of Compass Media',
    sandra: 'Digital content strategy and direct-response marketing',
    alt: 'Two members of Compass Media sitting together on an outdoor bench.',
    process: 'Where a campaign begins',
    body: 'Our first conversation covers your customers, your budget and the action you want them to take. For a paid campaign, those answers guide both the ad and the page that follows it.',
    film: 'Watch the studio films',
    script: 'Read an independent sample script',
    contact: 'Talk to Sandra about your project',
  },
  es: {
    title: 'Conoce a Compass.',
    intro: 'Somos una agencia creativa liderada por mujeres. Nacimos en Austin en 2017. Diseñamos marcas, producimos contenido y gestionamos campañas de publicidad digital.',
    nancy: 'Cofundadora de Compass Media',
    sandra: 'Estrategia de contenido digital y marketing de respuesta directa',
    alt: 'Dos integrantes de Compass Media sentadas en una banca al aire libre.',
    process: 'Dónde empieza una campaña',
    body: 'En la primera conversación hablamos de tus clientes, tu presupuesto y lo que quieres que haga tu público. En una campaña de pago, esas respuestas guían tanto el anuncio como la página a la que llega la gente.',
    film: 'Ver los videos del estudio',
    script: 'Leer un guion de muestra independiente',
    contact: 'Habla con Sandra sobre tu proyecto',
  },
};

function escape(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function renderServices(es, assets, link) {
  const language = es ? 'es' : 'en';
  const copy = serviceCopy[language];
  const entries = services.map(service => {
    const family = copy.items[service.slug];
    const [slug, name] = family.concept;
    const offerings = service[language][2].map(item => `<li><a href="${escape(link(item))}">${escape(serviceNames[item][es ? 1 : 0])}</a></li>`).join('');
    return `<article class="ci-capability"><div class="ci-capability-name"><h2><a href="${escape(link(service.slug))}">${escape(family.title)}</a></h2></div>
      <div class="ci-capability-body"><p>${escape(family.body)}</p><ul>${offerings}</ul></div>
      <div class="ci-application"><p>${es ? 'Concepto independiente' : 'Independent concept'}</p><a href="${escape(link(slug))}">${escape(name)}</a></div></article>`;
  }).join('');
  return `<div class="ci-page ci-services"><header class="ci-services-head">
    <div><h1>${copy.pageTitle}</h1><p class="ci-intro-text">${copy.intro}</p>
      <a class="ci-feature-link" href="${escape(link('video-strategy-advertising'))}">${copy.film} <span aria-hidden="true">↗</span></a></div>
    <figure><img src="${escape(assets)}studio-camera-team.webp" alt="${copy.alt}" width="1033" height="1550" decoding="async" fetchpriority="high"></figure>
  </header><div class="ci-capabilities">${entries}</div>${renderServiceQuote({ es })}</div>`;
}

function renderStudio(es, assets, link) {
  const copy = studioCopy[es ? 'es' : 'en'];
  return `<article class="ci-page ci-studio">
    <header class="ci-studio-portrait"><div><h1>${copy.title}</h1><p class="ci-intro-text">${copy.intro}</p>
      <dl class="ci-team"><div><dt><a href="https://www.linkedin.com/posts/nancy-huerta-817786155_hi-im-nancy-co-founder-of-compass-media-activity-7249180261819555840-45wh">Nancy Huerta</a></dt><dd>${copy.nancy}</dd></div>
      <div><dt><a href="https://www.linkedin.com/in/terrazassandra">Sandra Terrazas</a></dt><dd>${copy.sandra}</dd></div></dl>
      <a class="ci-feature-link" href="${escape(link('contact'))}">${copy.contact} <span aria-hidden="true">↗</span></a></div>
      <figure><img src="${escape(assets)}team-compass-outdoors.webp" alt="${copy.alt}" width="1024" height="1536" decoding="async" fetchpriority="high"></figure>
    </header>
    <section class="ci-studio-notes"><h2>${copy.process}</h2><div><p>${copy.body}</p>
      <div class="ci-proof-links"><a href="${escape(link('films'))}">${copy.film}</a><a href="${escape(link('concept-amazon'))}">${copy.script}</a></div></div></section>
  </article>`;
}

export function renderInterior({ page, es, assets, link }) {
  switch (page) {
    case 'services': return renderServices(es, assets, link);
    case 'studio': return renderStudio(es, assets, link);
    case 'contact': return `<div class="ci-contact">${renderInquiry({ es, assets, services })}</div>`;
    default: throw new Error(`Unknown interior page: ${page}`);
  }
}
