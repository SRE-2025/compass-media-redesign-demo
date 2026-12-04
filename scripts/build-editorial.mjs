import { writeFileSync } from 'node:fs';
import { projects, services, serviceNames } from './editorial-content.mjs';
import { writeLegacyPages, refreshPreviewSitemap } from './editorial-legacy.mjs';
import { writePortfolioWorksheet } from './editorial-worksheet.mjs';
import { renderInquiry } from './editorial-inquiry.mjs';

const dist = new URL('../dist/', import.meta.url);
const site = 'https://sre-2025.github.io/compass-media-redesign-demo/';
const social = 'https://www.instagram.com/compassmediadigital/';
const featured = projects.find((project) => project.feature) || projects[0];
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

function buildLanguage(es) {
  const t = (en, spanish) => es ? spanish : en;
  const assets = es ? '../assets/' : 'assets/';
  const root = new URL(es ? 'es/' : './', dist);
  const language = es ? 'es' : 'en';
  const link = (page, text, cls = '') => '<a class="' + cls + '" href="' + page + '.html">' + text + '</a>';
  const photo = (file, alt, eager = false) =>
    '<img src="' + assets + file + '" alt="' + escape(alt) + '" decoding="async" ' +
    (eager ? 'fetchpriority="high"' : 'loading="lazy"') + '>';
  const picture = (file, alt, eager = false) => '<figure class="photo">' + photo(file, alt, eager) + '</figure>';
  const nav = [
    ['work', t('Work', 'Proyectos')], ['services', t('Services', 'Servicios')],
    ['about', t('About', 'Nosotros')], ['contact', t('Contact', 'Contacto')]
  ];

  function shell(slug, title, description, body, active = slug) {
    const english = site + (slug === 'index' ? '' : slug + '.html');
    const spanish = site + 'es/' + (slug === 'index' ? '' : slug + '.html');
    const other = (es ? '../' : 'es/') + slug + '.html';
    const toggle = '<a class="language" href="' + other + '" lang="' + t('es', 'en') + '">' + t('Español', 'English') + '</a>';
    const family = active === 'services' && services.find((service) => service.slug === slug || service[language][2].includes(slug));
    const contactPath = family ? 'contact.html?service=' + family.slug : 'contact.html';
    const logo = '<img src="' + assets + 'compass-logo.webp" alt="Compass Media" width="154" height="33"><span class="brand-line">' +
      t('Creative Growth Agency', 'Agencia de crecimiento creativo') + '</span>';
    const links = nav.map(([page, label]) => '<a href="' + page + '.html"' +
      (page === active ? ' aria-current="' + (page === slug ? 'page' : 'location') + '"' : '') + '>' + label + '</a>').join('');
    const showInvitation = active !== 'contact' && !['portfolio-selection', 'about', 'privacy-policy', 'cookie-policy'].includes(slug)
      && !projects.some((project) => project.slug === slug);
    const shareAlt = t('Compass Media wordmark beneath a glass prism in golden light', 'Logotipo de Compass Media bajo un prisma de cristal iluminado en dorado');
    const socialPreview = slug === 'portfolio-selection' ? '' : [
      ['og:type', 'website'], ['og:site_name', 'Compass Media'], ['og:locale', es ? 'es_US' : 'en_US'],
      ['og:title', title], ['og:description', description], ['og:url', t(english, spanish)],
      ['og:image', site + 'assets/compass-share.jpg'], ['og:image:type', 'image/jpeg'],
      ['og:image:width', '1200'], ['og:image:height', '630'], ['og:image:alt', shareAlt]
    ].map(([property, value]) => '<meta property="' + property + '" content="' + escape(value) + '">').join('\n') +
      '\n<meta name="twitter:card" content="summary_large_image">\n';
    return '<!doctype html>\n<html lang="' + language + '">\n<head>\n' +
      '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n' +
      '<title>' + escape(title) + '</title><meta name="description" content="' + escape(description) + '">\n' +
      socialPreview + '<meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#0b1642">\n' +
      '<link rel="icon" href="' + assets + 'compass-icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="' + assets + 'apple-touch-icon.png">\n' +
      '<link rel="canonical" href="' + t(english, spanish) + '"><link rel="alternate" hreflang="en" href="' + english + '"><link rel="alternate" hreflang="es" href="' + spanish + '">\n' +
      '<link rel="preload" as="font" type="font/woff2" crossorigin href="' + assets + 'type/jost-latin.woff2"><link rel="preload" as="font" type="font/woff2" crossorigin href="' + assets + 'type/figtree-latin.woff2">\n' +
      '<link rel="stylesheet" href="' + assets + 'editorial.css?v=4"><script defer src="' + assets + 'editorial.js?v=1"></script>\n' +
      '</head><body>\n<a class="skip" href="#main">' + t('Skip to content', 'Ir al contenido') + '</a>\n' +
      '<header class="masthead"><div class="wrap masthead-inner"><a class="wordmark" href="index.html">' + logo + '</a>' +
      '<nav class="primary" aria-label="' + t('Primary', 'Principal') + '">' + links + '</nav>' +
      toggle + '</div></header>\n<main id="main">' + body + '</main>\n' +
      '<footer class="signature"><div class="wrap">' +
      (showInvitation ? '<div class="footer-call"><h2>' + t('What’s next for your brand?', '¿Qué sigue para tu marca?') + '</h2>' +
      '<a class="button gold" href="' + contactPath + '">' + t('Let’s talk', 'Hablemos') + '</a></div>' : '') +
      '<div class="footer-links"><a class="wordmark" href="index.html">' + logo + '</a>' +
      '<div><a href="mailto:sandra@compassmedia.io">sandra@compassmedia.io</a><a href="tel:+15129004053">512-900-4053</a></div>' +
      '<div><a href="' + social + '">Instagram</a><a href="https://www.facebook.com/compassmediadigital">Facebook</a></div></div>' +
      '<div class="footer-bottom"><small>© ' + new Date().getFullYear() + ' Compass Media · Austin, Texas</small><div>' +
      link('privacy-policy', t('Privacy', 'Privacidad')) + link('cookie-policy', 'Cookies') + toggle + '</div></div></div></footer>\n</body></html>\n';
  }

  const save = (slug, title, desc, body, active) => writeFileSync(new URL(slug + '.html', root), shell(slug, title, desc, body, active), 'utf8');
  const heading = (title, description, before = '') =>
    '<header class="wrap interior-head">' + before + '<h1>' + title + '</h1>' + (description ? '<p class="lead">' + description + '</p>' : '') + '</header>';
  const selected = (items, level, className = '') => '<div class="project-grid ' + className + '">' + items.map((p) => {
    const copy = p[language];
    return '<article class="project"><a href="' + p.slug + '.html">' + picture(p.cover, copy.alt) +
      '<div class="project-caption"><h' + level + '>' + escape(copy.name) + '</h' + level + '>' +
      '<span class="project-label">' + escape(copy.category) + '</span></div></a></article>';
  }).join('') + '</div>';

  const serviceRows = (expanded = false) => {
    const tag = expanded ? 'h2' : 'h3';
    return '<div class="service-list">' + services.map(({slug, [language]: [name, desc, items]}) =>
      '<article><' + tag + '>' + link(slug, escape(name)) + '</' + tag + '><p>' + escape(desc) + '</p>' +
      (expanded ? '<ul>' + items.map((item) => '<li>' + link(item, escape(serviceNames[item][es ? 1 : 0])) + '</li>').join('') + '</ul>' : '') +
      '</article>').join('') + '</div>';
  };

  const description = t(
    'Compass Media is an Austin creative agency for brand identity, campaign films, websites, and paid media.',
    'Compass Media es una agencia creativa en Austin que diseña identidades, produce videos y desarrolla sitios web y campañas publicitarias.'
  );
  const featureCopy = featured[language];
  const featureImage = featured.feature?.image || featured.cover;
  const featureAlt = featured.feature?.[language] || featureCopy.alt;
  save('index', t('Compass Media | Brand Design & Campaigns in Austin', 'Compass Media | Diseño de marca y campañas en Austin'), description,
    '<section class="wrap opening"><div class="opening-copy"><div class="opening-title"><p class="eyebrow">' +
    t('Creative agency in Austin, Texas', 'Agencia creativa en Austin, Texas') + '</p><h1>' +
    t('Worth a second look.', 'Una marca que se recuerda.') + '</h1></div><div class="opening-intro"><p class="lead">' +
    t('We shape how your brand shows up, from the film that catches someone’s eye to the website where they decide to buy.',
      'Damos forma a tu marca, desde el video que despierta interés hasta el sitio donde tus clientes deciden comprar.') +
    '</p><div class="opening-actions">' + link('contact', t('Start a project', 'Iniciar un proyecto'), 'button') +
    link('work', t('Explore the work', 'Ver el portafolio'), 'line-link') + '</div></div></div>' +
    '<a class="opening-photo" href="' + featured.slug + '.html">' + picture(featureImage, featureAlt, true) +
    '<div class="feature-caption"><strong>' + escape(featureCopy.name) + '</strong><span>' +
    t('Featured concept', 'Concepto destacado') + '</span></div></a></section>' +
    '<section class="work-section"><div class="wrap studio-selections"><div class="selection-heading"><h2>' +
    t('Studio studies', 'Estudios creativos') + '</h2><p>' +
    t('Original concepts in product storytelling and visual identity.', 'Conceptos originales de narrativa de producto e identidad visual.') + '</p>' +
    link('work', t('All studies & films', 'Todos los estudios y videos'), 'line-link') + '</div>' +
    selected(projects.filter((p) => p !== featured), 3, 'companion-studies') + '</div></section>' +
    '<section class="wrap split-section"><div><h2>' + t('What can we help you make?', '¿Qué te gustaría crear?') + '</h2>' +
    link('services', t('Explore services', 'Explorar servicios'), 'line-link') + '</div>' + serviceRows() + '</section>');

  const reels = [
    ['ident', 'studio-ident', t('Light into form', 'De la luz a la forma'), t('An original motion study in Compass navy and gold.', 'Un estudio de movimiento en los tonos azul marino y dorado de Compass.')],
    ['reel-strategy', 'video-strategy-advertising', t('Behind the campaign', 'Detrás de la campaña'), t('The Compass team on bringing creative and advertising together.', 'El equipo de Compass explica cómo une creatividad y publicidad.')],
    ['reel-marketing', 'video-marketing-insights', t('A marketing minute', 'Un minuto de marketing'), t('A short perspective from the team on planning your marketing.', 'Una reflexión breve del equipo sobre cómo planificar tu marketing.')]
  ];
  const film = (file, label) => '<video controls playsinline preload="none" aria-label="' + escape(label) + '" poster="' + assets + file +
    '.jpg"><source src="' + assets + file + '.mp4" type="video/mp4"></video>';

  const workIntro = t('Three original concepts explore how a brand takes shape in print, on screen, and out in the city.',
    'Tres conceptos originales exploran cómo cobra vida una marca en papel, en pantalla y en la calle.');
  save('work', t('Concept Portfolio & Studio Films | Compass Media', 'Portafolio conceptual y videos | Compass Media'), workIntro,
    '<header class="wrap collection-head"><h1>' + t('Concept portfolio', 'Portafolio conceptual') + '</h1><p class="lead">' +
    workIntro + '</p></header>' +
    '<section class="wrap portfolio" aria-label="' + t('Concept studies', 'Estudios conceptuales') + '">' + selected(projects, 2) + '</section>' +
    '<section class="motion"><div class="wrap motion-layout"><div class="motion-copy"><h2>' + t('Studio films', 'Videos del estudio') + '</h2><p>' +
    t('A motion study and two conversations with the Compass team.', 'Un estudio de movimiento y dos conversaciones con el equipo de Compass.') +
    '</p><a class="line-link" href="' + social + '">' + t('More on Instagram', 'Más en Instagram') + '</a></div>' +
    '<div class="reels" tabindex="0" role="region" aria-label="' + t('Studio films', 'Videos del estudio') + '">' +
    reels.map(([file, slug, label]) => '<article>' + film(file, label) + '<h3>' + link(slug, escape(label)) + '</h3></article>').join('') +
    '</div></div></section>');

  for (const [file, slug, label, summary] of reels) {
    save(slug, label + ' | Compass Media', summary,
      '<article class="wrap film-detail"><div>' + link('work', t('Back to portfolio', 'Volver al portafolio'), 'line-link') +
      '<h1>' + escape(label) + '</h1><p class="lead">' + summary + '</p></div>' + film(file, label) + '</article>', 'work');
  }

  for (const [index, p] of projects.entries()) {
    const copy = p[language];
    const next = projects[(index + 1) % projects.length];
    save(p.slug, copy.name + t(' | Concept Study | Compass Media', ' | Estudio conceptual | Compass Media'), copy.brief,
      '<article class="wrap study"><header class="study-head">' + link('work', t('Back to portfolio', 'Volver al portafolio'), 'line-link') +
      '<div class="study-title"><div><p class="eyebrow">' + t('Concept study', 'Estudio conceptual') + ' · ' + escape(copy.category) +
      '</p><h1>' + escape(copy.name) + '</h1></div><p class="lead">' + escape(copy.brief) + '</p></div></header>' +
      '<div class="study-image">' + picture(p.feature?.image || p.cover, p.feature?.[language] || copy.alt, true) + '</div>' +
      '<div class="study-notes"><div><h2>' + t('Creative direction', 'Dirección creativa') + '</h2><p>' + escape(copy.direction) + '</p></div>' +
      '<a class="line-link" href="contact.html?service=' + p.serviceSlug + '">' + t('Discuss a similar project', 'Hablemos de un proyecto similar') + '</a></div>' +
      '<section class="study-formats"><h2>' + t('Across formats', 'En distintos formatos') + '</h2><dl>' +
      copy.executions.map(([format, treatment]) => '<div><dt>' + escape(format) + '</dt><dd>' + escape(treatment) + '</dd></div>').join('') + '</dl></section>' +
      '<div class="study-next"><span>' + t('Next study', 'Siguiente estudio') + '</span>' +
      link(next.slug, escape(next[language].name), 'line-link') + '</div></article>', 'work');
  }

  const servicesIntro = t('Brand design, content production, and digital campaigns. Choose a starting point for your next brief.',
    'Diseño de marca, producción de contenido y campañas digitales. Encuentra un punto de partida para tu próximo proyecto.');
  save('services', t('Creative & Marketing Services | Compass Media', 'Servicios creativos y de marketing | Compass Media'), servicesIntro,
    heading(t('Creative services', 'Servicios creativos'), servicesIntro) +
    '<div class="wrap service-index">' + serviceRows(true) + '</div>');

  const aboutIntro = t('Founded in Austin in 2017, Compass Media is a women-led studio with a team spanning brand design, production, and media planning.',
    'Compass Media nació en Austin en 2017. Somos un estudio liderado por mujeres que reúne diseño de marca, producción y planificación de medios.');
  save('about', t('The Austin Studio | Compass Media', 'El estudio en Austin | Compass Media'), aboutIntro,
    heading(t('The studio', 'El estudio'), aboutIntro) +
    '<section class="wrap about-layout">' + picture('team-compass-outdoors.webp', t('The co-founders of Compass Media in Austin', 'Las cofundadoras de Compass Media en Austin'), true) +
    '<div><h2>' + t('It starts with a conversation.', 'Empezamos por escucharte.') + '</h2><p class="lead">' +
    t('We start by asking what needs to change for your business. A launch needs a clear introduction. A campaign needs a place to send the people it reaches.',
      'Primero queremos entender qué debe cambiar para tu negocio. Un lanzamiento necesita una buena presentación. Una campaña necesita un sitio que reciba a quienes llegan por el anuncio.') +
    '</p><p class="about-detail">' +
    t('Once we know the audience and the budget, we plan the creative, the media, and the landing page together. That way the promise in the ad carries through to the next step.',
      'Con el público y el presupuesto definidos, planificamos juntos las piezas, los medios y la página de destino. Así, quien llega encuentra lo que el anuncio le prometió.') +
    '</p>' + link('contact', t('Talk to the studio', 'Habla con el estudio'), 'line-link') + '</div></section>');

  save('contact', t('Start a Project | Compass Media', 'Inicia un proyecto | Compass Media'),
    t('Tell the Austin studio about your brand, content, or campaign brief.', 'Cuéntale al estudio en Austin tu idea de marca, contenido o campaña.'),
    renderInquiry({ es, assets, services }));

  writeLegacyPages({ es, root, site, save, heading, link });
  writePortfolioWorksheet({ es, assets, save });
}

buildLanguage(false);
buildLanguage(true);
refreshPreviewSitemap(dist, site);
