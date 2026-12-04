import { services, serviceNames } from './editorial-content.mjs';
import { renderInquiry } from './editorial-inquiry.mjs';

const serviceCopy = {
  en: {
    pageTitle: 'Creative services',
    intro: 'Tell us what you’re putting into the world. We can shape how it looks, make the content and plan where people will see it.',
    alt: 'Two members of the Compass production team frame a shot beside a light on set.',
    caption: 'On set with Compass Media',
    items: {
      'social-content': {
        title: 'Social & content',
        body: 'A shoot day starts with the calendar. We plan the stories, capture stills and film, then edit each piece for the channel where it will run.',
        concept: ['concept-amazon', 'Amazon film script', 'Speculative film'],
      },
      'brand-web': {
        title: 'Brand & web',
        body: 'We put a visual identity to work in the details people touch, from the type on a menu to the links on a mobile site.',
        concept: ['concept-torchys', 'Torchy’s menu design', 'Speculative design'],
      },
      'ads-video': {
        title: 'Campaigns & growth',
        body: 'A campaign needs an offer, a place to run and a next step. We develop the creative, plan paid placements and connect the ad to the page people land on.',
        concept: ['concept-whole-foods', 'Whole Foods Market recipe card', 'Speculative activation'],
      },
    },
  },
  es: {
    pageTitle: 'Servicios creativos',
    intro: 'Cuéntanos qué vas a lanzar. Podemos darle una identidad visual, producir el contenido y planificar dónde llegará a tu público.',
    alt: 'Dos integrantes del equipo de producción de Compass encuadran una toma junto a una luz de estudio.',
    caption: 'En rodaje con Compass Media',
    items: {
      'social-content': {
        title: 'Redes y contenido',
        body: 'Cada rodaje empieza con el calendario editorial. Elegimos las historias, producimos fotos y videos y adaptamos las piezas al canal donde se publicarán.',
        concept: ['concept-amazon', 'Guion de video para Amazon', 'Video especulativo'],
      },
      'brand-web': {
        title: 'Marca y sitios web',
        body: 'Damos forma a una identidad en cada punto de contacto, desde la tipografía de un menú hasta los enlaces de un sitio móvil.',
        concept: ['concept-torchys', 'Diseño de menú de Torchy’s', 'Diseño especulativo'],
      },
      'ads-video': {
        title: 'Campañas y crecimiento',
        body: 'Una campaña necesita una oferta, un medio y un siguiente paso. Diseñamos las piezas, planificamos la pauta y conectamos el anuncio con su página de destino.',
        concept: ['concept-whole-foods', 'Tarjeta de recetas de Whole Foods Market', 'Activación especulativa'],
      },
    },
  },
};

const studioCopy = {
  en: {
    title: 'The Austin studio',
    intro: 'Compass Media began in Austin in 2017. Our women-led team brings brand design, content production and media planning together.',
    people: 'Co-founder Nancy Huerta and Sandra Terrazas are part of the team. Sandra’s background in content strategy and direct-response marketing shapes how we plan the step after someone sees an ad.',
    alt: 'Two members of the Compass Media team sitting together on an outdoor bench.',
    caption: 'The Compass Media team in Austin',
    process: 'Before the camera rolls',
    body: 'For a fifteen-second spot, we decide what the viewer should notice in the first four seconds. We write the action and the sound together. The crew can then plan exactly which shots the edit needs.',
    link: 'Read the fifteen-second Amazon concept',
    contact: 'Get in touch with the studio',
  },
  es: {
    title: 'El estudio en Austin',
    intro: 'Compass Media nació en Austin en 2017. Somos un estudio liderado por mujeres que reúne diseño de marca, producción de contenido y planificación de medios.',
    people: 'En el equipo están Nancy Huerta, cofundadora, y Sandra Terrazas. La experiencia de Sandra en estrategia de contenido y marketing de respuesta directa nos ayuda a pensar qué pasará después de que alguien vea un anuncio.',
    alt: 'Dos integrantes de Compass Media sentadas en una banca al aire libre.',
    caption: 'El equipo de Compass Media en Austin',
    process: 'Antes de encender la cámara',
    body: 'En un anuncio de quince segundos, decidimos qué debe captar la atención en los primeros cuatro. Escribimos la acción y el sonido a la vez. Así, el equipo sabe qué tomas necesita para el montaje.',
    link: 'Leer el guion de quince segundos del concepto para Amazon',
    contact: 'Contactar al estudio',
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
    const [slug, name, credit] = family.concept;
    const offerings = service[language][2].map(item => `<li><a href="${escape(link(item))}">${escape(serviceNames[item][es ? 1 : 0])}</a></li>`).join('');
    return `<article class="ci-capability"><div class="ci-capability-name"><h2><a href="${escape(link(service.slug))}">${escape(family.title)}</a></h2></div>
      <div class="ci-capability-body"><p>${escape(family.body)}</p><ul>${offerings}</ul></div>
      <div class="ci-application"><p>${credit}</p><a href="${escape(link(slug))}">${escape(name)}</a></div></article>`;
  }).join('');
  return `<div class="ci-page ci-services"><header class="ci-services-head">
    <div><h1>${copy.pageTitle}</h1><p class="ci-intro-text">${copy.intro}</p></div>
    <figure><img src="${escape(assets)}studio-camera-team.webp" alt="${copy.alt}" decoding="async"><figcaption>${copy.caption}</figcaption></figure>
  </header><div class="ci-capabilities">${entries}</div></div>`;
}

function renderStudio(es, assets, link) {
  const copy = studioCopy[es ? 'es' : 'en'];
  return `<article class="ci-page ci-studio">
    <header class="ci-studio-portrait"><div><h1>${copy.title}</h1><p class="ci-intro-text">${copy.intro}</p><p class="ci-people">${copy.people}</p></div>
      <figure><img src="${escape(assets)}team-compass-outdoors.webp" alt="${copy.alt}" decoding="async" fetchpriority="high"><figcaption>${copy.caption}</figcaption></figure>
    </header>
    <section class="ci-studio-notes"><h2>${copy.process}</h2><div><p>${copy.body}</p>
      <a href="${escape(link('concept-amazon'))}">${copy.link}</a></div></section>
    <a class="ci-studio-contact" href="${escape(link('contact'))}">${copy.contact}</a>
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
