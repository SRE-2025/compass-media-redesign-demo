import { writeFileSync } from 'node:fs';
import { projects, services, serviceNames } from './editorial-content.mjs';
import { writeLegacyPages, refreshPreviewSitemap } from './editorial-legacy.mjs';
import { writePortfolioWorksheet } from './editorial-worksheet.mjs';

const dist = new URL('../dist/', import.meta.url);
const site = 'https://sre-2025.github.io/compass-media-redesign-demo/';
const social = 'https://www.instagram.com/compassmediadigital/';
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
    const logo = '<img src="' + assets + 'compass-logo.webp" alt="Compass Media" width="154" height="33"><span class="brand-line">' +
      t('Creative Growth Agency', 'Agencia de crecimiento creativo') + '</span>';
    const links = nav.map(([page, label]) => '<a href="' + page + '.html"' +
      (page === active ? ' aria-current="' + (page === slug ? 'page' : 'location') + '"' : '') + '>' + label + '</a>').join('');
    return '<!doctype html>\n<html lang="' + language + '">\n<head>\n' +
      '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n' +
      '<title>' + escape(title) + '</title><meta name="description" content="' + escape(description) + '">\n' +
      '<meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#0b1642">\n' +
      '<link rel="icon" href="' + assets + 'compass-icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="' + assets + 'apple-touch-icon.png">\n' +
      '<link rel="canonical" href="' + t(english, spanish) + '"><link rel="alternate" hreflang="en" href="' + english + '"><link rel="alternate" hreflang="es" href="' + spanish + '">\n' +
      '<link rel="preload" as="font" type="font/woff2" crossorigin href="' + assets + 'type/instrument.woff2"><link rel="stylesheet" href="' + assets + 'editorial.css?v=2"><script defer src="' + assets + 'editorial.js?v=1"></script>\n' +
      '</head><body>\n<a class="skip" href="#main">' + t('Skip to content', 'Ir al contenido') + '</a>\n' +
      '<header class="masthead"><div class="wrap masthead-inner"><a class="wordmark" href="index.html">' + logo + '</a>' +
      '<nav class="primary" aria-label="' + t('Primary', 'Principal') + '">' + links + '</nav>' +
      toggle + '</div></header>\n<main id="main">' + body + '</main>\n' +
      '<footer class="signature"><div class="wrap">' +
      (active === 'contact' || slug === 'portfolio-selection' ? '' : '<div class="footer-call"><h2>' + t('What’s next for <em>your brand?</em>', '¿Qué sigue para <em>tu marca?</em>') + '</h2>' +
      link('contact', t('Let’s talk', 'Hablemos'), 'button gold') + '</div>') +
      '<div class="footer-links"><a class="wordmark" href="index.html">' + logo + '</a>' +
      '<div><a href="mailto:sandra@compassmedia.io">sandra@compassmedia.io</a><a href="tel:+15129004053">512-900-4053</a></div>' +
      '<div><a href="' + social + '">Instagram</a><a href="https://www.facebook.com/compassmediadigital">Facebook</a></div></div>' +
      '<div class="footer-bottom"><small>© ' + new Date().getFullYear() + ' Compass Media · Austin, Texas</small><div>' +
      link('privacy-policy', t('Privacy', 'Privacidad')) + link('cookie-policy', 'Cookies') + toggle + '</div></div></div></footer>\n</body></html>\n';
  }

  const save = (slug, title, desc, body, active) => writeFileSync(new URL(slug + '.html', root), shell(slug, title, desc, body, active), 'utf8');
  const heading = (title, description, before = '') =>
    '<header class="wrap interior-head">' + before + '<h1>' + title + '</h1>' + (description ? '<p class="lead">' + description + '</p>' : '') + '</header>';
  const selected = (level = 3) => '<div class="project-grid">' + projects.map((p) => {
    const copy = p[language];
    return '<article class="project"><a href="' + p.slug + '.html">' + picture(p.cover, copy.alt) +
      '<div class="project-caption"><span class="project-label">' + escape(copy.category) + '</span><h' + level + '>' +
      escape(copy.name) + '</h' + level + '></div></a></article>';
  }).join('') + '</div>';

  const serviceRows = (expanded = false) => '<div class="service-list">' + services.map(({slug, [language]: [name, desc, items]}) =>
    '<article><h3>' + link(slug, name) + '</h3><p>' + desc + '</p>' +
    (expanded ? '<ul>' + items.map((item) => '<li>' + link(item, serviceNames[item][es ? 1 : 0]) + '</li>').join('') + '</ul>' : '') +
    '</article>').join('') + '</div>';

  const description = t(
    'Austin-based bilingual creative agency for social media, content production, branding, websites, and digital campaigns.',
    'Agencia creativa bilingüe en Austin especializada en redes sociales, producción de contenido, marca, sitios web y campañas digitales.'
  );

  save('index', t('Compass Media | Bilingual Creative Agency in Austin', 'Compass Media | Agencia creativa bilingüe en Austin'), description,
    '<section class="wrap opening"><div class="opening-copy"><p class="eyebrow">' +
    t('Creative agency in Austin, Texas', 'Agencia creativa en Austin, Texas') + '</p><h1>' +
    t('One brand.<br><em>Two languages.</em>', 'Una marca.<br><em>Dos idiomas.</em>') + '</h1><p class="lead">' +
    t('We create brand identities, films, and campaigns for English- and Spanish-speaking audiences.',
      'Creamos identidades de marca, videos y campañas para conectar con el público que habla inglés o español.') +
    '</p>' + link('work', t('Explore the portfolio', 'Explorar el portafolio'), 'button') + '</div>' +
    '<div class="opening-photo">' + picture('direction/prism.webp',
      t('A glass prism bending a beam of gold light', 'Un prisma de cristal refracta un haz de luz dorada'), true) + '</div></section>' +
    '<section class="work-section"><div class="wrap"><div class="section-bar"><div><h2>' +
    t('Creative studies', 'Estudios creativos') + '</h2><p>' +
    t('Three illustrative concepts for the portfolio.', 'Tres propuestas conceptuales para el portafolio.') + '</p></div>' +
    link('work', t('Portfolio & films', 'Portafolio y videos'), 'line-link') + '</div>' + selected() + '</div></section>' +
    '<section class="wrap split-section"><div><h2>' + t('What we do', 'Qué hacemos') + '</h2>' +
    link('services', t('Explore services', 'Explorar servicios'), 'line-link') + '</div>' + serviceRows() + '</section>');

  const reels = [
    ['ident', 'studio-ident', t('Light into form', 'De la luz a la forma'), t('An original motion study in Compass navy and gold.', 'Un estudio de movimiento en los tonos azul marino y dorado de Compass.')],
    ['reel-strategy', 'video-strategy-advertising', t('Behind the campaign', 'Detrás de la campaña'), t('The Compass team on bringing creative and advertising together.', 'El equipo de Compass explica cómo une creatividad y publicidad.')],
    ['reel-marketing', 'video-marketing-insights', t('A marketing minute', 'Un minuto de marketing'), t('A short perspective from the team on planning your marketing.', 'Una reflexión breve del equipo sobre cómo planificar tu marketing.')]
  ];
  const film = (file, label) => '<video controls playsinline preload="none" aria-label="' + escape(label) + '" poster="' + assets + file +
    '.jpg"><source src="' + assets + file + '.mp4" type="video/mp4"></video>';

  save('work', t('Concept Portfolio & Studio Films | Compass Media', 'Portafolio conceptual y videos | Compass Media'), description,
    '<header class="wrap collection-head"><h1>' + t('Concept portfolio', 'Portafolio conceptual') + '</h1><p class="lead">' +
    t('Three illustrative briefs exploring how a brand can look, sound, and move. Each is a placeholder for a future client story.',
      'Tres propuestas que exploran cómo se ve, suena y se mueve una marca. Cada una reserva un lugar para un futuro proyecto de cliente.') + '</p></header>' +
    '<section class="wrap portfolio" aria-label="' + t('Concept studies', 'Estudios conceptuales') + '">' + selected(2) + '</section>' +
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
      '<div class="study-image">' + picture(p.cover, copy.alt, true) + '</div><div class="study-notes"><div><h2>' +
      t('Creative direction', 'Dirección creativa') + '</h2><p>' + escape(copy.direction) + '</p></div><div><h2>' +
      t('Potential applications', 'Posibles aplicaciones') + '</h2><ul>' +
      copy.applications.map((s) => '<li>' + escape(s) + '</li>').join('') + '</ul></div></div>' +
      '<div class="study-next"><span>' + t('Next study', 'Siguiente estudio') + '</span>' +
      link(next.slug, escape(next[language].name), 'line-link') + '</div></article>', 'work');
  }

  save('services', t('Services | Compass Media', 'Servicios | Compass Media'), description,
    heading(t('Creative services', 'Servicios creativos'),
      t('From day-to-day social to a new brand or campaign, we bring the right mix of strategy and production to the work.',
        'Desde la gestión diaria de redes hasta una nueva marca o campaña, reunimos la estrategia y la producción adecuadas para cada proyecto.')) +
    '<div class="wrap service-index">' + serviceRows(true) + '</div>');

  save('about', t('About | Compass Media', 'Nosotros | Compass Media'), description,
    heading(t('Meet Compass Media', 'Conoce Compass Media'),
      t('A women-led creative agency founded in Austin in 2017, working in English and Spanish.',
        'Una agencia creativa liderada por mujeres, fundada en Austin en 2017. Trabajamos en inglés y español.')) +
    '<section class="wrap about-layout">' + picture('team-compass-outdoors.webp', t('Compass Media’s co-founders together outdoors', 'Las cofundadoras de Compass Media al aire libre'), true) +
    '<div><h2>' + t('A partner from the first conversation', 'Un equipo que te acompaña desde el inicio') + '</h2><p class="lead">' +
    t('We started Compass to bring strategic thinking and hands-on creative work together. We get to know how your business works, who you want to reach, and what you want people to remember. That gives us a clear direction for everything we make together.',
      'Creamos Compass para unir estrategia y ejecución creativa. Conocemos tu negocio, a quién quieres llegar y qué quieres que recuerden de tu marca. Así damos una dirección clara a todo lo que hacemos juntos.') +
    '</p>' + link('contact', t('Get in touch', 'Contáctanos'), 'line-link') + '</div></section>');

  save('contact', t('Contact | Compass Media', 'Contacto | Compass Media'), description,
    '<section class="wrap inquiry"><div><p class="eyebrow">' + t('New business', 'Nuevos proyectos') + '</p><h1>' +
    t('Tell us about<br><em>your project.</em>', 'Hablemos de<br><em>tu proyecto.</em>') + '</h1><p class="lead">' +
    t('What are you launching, who do you want to reach, and when? We’d love to hear the brief.',
      '¿Qué estás preparando, a quién quieres llegar y para cuándo? Cuéntanos qué tienes en mente.') +
    '</p><a class="button" href="https://compassmedia.io/' + t('en_us/contact/', 'es/contact/') + '">' +
    t('Start a project inquiry', 'Cuéntanos tu proyecto') + '</a></div><dl class="inquiry-details"><div><dt>' +
    t('Email', 'Correo electrónico') + '</dt><dd><a href="mailto:sandra@compassmedia.io">sandra@compassmedia.io</a></dd></div><div><dt>' +
    t('Call', 'Teléfono') + '</dt><dd><a href="tel:+15129004053">512-900-4053</a></dd></div><div><dt>' +
    t('Studio', 'Estudio') + '</dt><dd>Austin, Texas</dd></div></dl></section>');

  writeLegacyPages({ es, root, site, save, heading, link });
  writePortfolioWorksheet({ es, assets, save });
}

buildLanguage(false);
buildLanguage(true);
refreshPreviewSitemap(dist, site);
