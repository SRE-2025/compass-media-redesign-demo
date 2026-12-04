import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { projects, services, serviceNames } from './editorial-content.mjs';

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
    const logo = '<img src="' + assets + 'compass-logo.webp" alt="Compass Media" width="154" height="34">';
    const links = nav.map(([page, label]) => '<a href="' + page + '.html"' +
      (page === active ? ' aria-current="page"' : '') + '>' + label + '</a>').join('');
    return '<!doctype html>\n<html lang="' + language + '">\n<head>\n' +
      '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n' +
      '<title>' + escape(title) + '</title><meta name="description" content="' + escape(description) + '">\n' +
      '<meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#0b1642">\n' +
      '<link rel="icon" href="' + assets + 'compass-icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="' + assets + 'apple-touch-icon.png">\n' +
      '<link rel="canonical" href="' + t(english, spanish) + '"><link rel="alternate" hreflang="en" href="' + english + '"><link rel="alternate" hreflang="es" href="' + spanish + '">\n' +
      '<link rel="stylesheet" href="' + assets + 'editorial.css?v=1"><script defer src="' + assets + 'editorial.js?v=1"></script>\n' +
      '</head><body>\n<a class="skip" href="#main">' + t('Skip to content', 'Ir al contenido') + '</a>\n' +
      '<header class="masthead"><div class="wrap masthead-inner"><a class="wordmark" href="index.html">' + logo + '</a>' +
      '<nav class="primary" aria-label="' + t('Primary', 'Principal') + '">' + links + '</nav>' +
      toggle + '</div></header>\n<main id="main">' + body + '</main>\n' +
      '<footer class="signature"><div class="wrap">' +
      (active === 'contact' ? '' : '<div class="footer-call"><h2>' + t('What’s next for <em>your brand?</em>', '¿Qué sigue para <em>tu marca?</em>') + '</h2>' +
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
  const alt = (project, index) => (es ? project.altEs : project.alt)[index];
  const selected = () => '<div class="project-grid">' + projects.map((p) =>
    '<article class="project"><a href="' + p.slug + '.html">' + picture(p.cover, alt(p, 0)) +
    '<span class="project-label">' + escape(p[language][0]) + '</span><h3>' + escape(p.name) + '</h3></a></article>').join('') + '</div>';

  const serviceRows = (expanded = false) => '<div class="service-list">' + services.map(({slug, [language]: [name, desc, items]}) =>
    '<article><h3>' + link(slug, name) + '</h3><p>' + desc + '</p>' +
    (expanded ? '<ul>' + items.map((item) => '<li>' + link(item, serviceNames[item][es ? 1 : 0]) + '</li>').join('') + '</ul>' : '') +
    '</article>').join('') + '</div>';

  const description = t(
    'Austin-based bilingual creative agency for social media, content production, branding, websites, and digital campaigns.',
    'Agencia creativa bilingüe en Austin especializada en redes sociales, producción de contenido, marca, sitios web y campañas digitales.'
  );

  save('index', t('Compass Media | Bilingual Creative Agency in Austin', 'Compass Media | Agencia creativa bilingüe en Austin'), description,
    '<section class="wrap opening"><div class="opening-copy"><p class="eyebrow">' + t('Bilingual creative agency · Austin, TX', 'Agencia creativa bilingüe · Austin, TX') +
    '</p><h1>' + t('Good work.<br><em>Clear direction.</em>', 'Buen trabajo.<br><em>Rumbo claro.</em>') + '</h1><p class="lead">' +
    t('Compass Media brings strategy, content, and design together for brands that want to connect in English and Spanish.',
      'Compass Media une estrategia, contenido y diseño para marcas que buscan conectar en inglés y español.') +
    '</p>' + link('work', t('Explore our work', 'Explora nuestros proyectos'), 'button') + '</div>' +
    '<a class="opening-photo" href="case-buenos-aires.html">' + picture('feed-buenos-drink.webp',
      t('An orange cocktail held up at Buenos Aires Café', 'Un cóctel naranja en Buenos Aires Café'), true) +
    '<span>' + t('On location at Buenos Aires Café', 'En Buenos Aires Café') + '</span></a></section>' +
    '<section class="work-section"><div class="wrap"><div class="section-bar"><h2>' + t('Selected work', 'Proyectos seleccionados') + '</h2>' +
    link('work', t('View the portfolio', 'Ver portafolio'), 'line-link') + '</div>' + selected() + '</div></section>' +
    '<section class="wrap split-section"><div><h2>' + t('How we can help', 'Cómo podemos ayudarte') + '</h2>' +
    link('services', t('Explore services', 'Explorar servicios'), 'line-link') + '</div>' + serviceRows() + '</section>');

  const reels = [
    ['reel-restaurant', 'video-food-hospitality', t('Food & hospitality', 'Gastronomía y hospitalidad')],
    ['reel-strategy', 'video-strategy-advertising', t('Strategy & advertising', 'Estrategia y publicidad')],
    ['reel-marketing', 'video-marketing-insights', t('Marketing insights', 'Perspectivas de marketing')]
  ];
  const film = (file, label) => '<video controls playsinline preload="none" aria-label="' + escape(label) + '" poster="' + assets + file +
    '.jpg"><source src="' + assets + file + '.mp4" type="video/mp4"></video>';
  save('work', t('Selected Work | Compass Media', 'Proyectos seleccionados | Compass Media'), description,
    heading(t('Selected work', 'Proyectos seleccionados'),
      t('A look at what we make for hospitality, food and beverage, and healthcare brands.',
        'Una mirada a lo que creamos para marcas de hospitalidad, alimentos y bebidas, y salud.')) +
    '<section class="wrap portfolio" aria-label="' + t('Featured projects', 'Proyectos destacados') + '">' + selected() + '</section>' +
    '<section class="work-section motion"><div class="wrap"><div class="section-bar"><h2>' + t('In motion', 'En movimiento') + '</h2>' +
    '<a class="line-link" href="' + social + '">' + t('More on Instagram', 'Más en Instagram') + '</a></div>' +
    '<div class="reels">' + reels.map(([file, slug, label]) => '<article>' + film(file, label) + '<h3>' + link(slug, escape(label)) + '</h3></article>').join('') +
    '</div></div></section>');

  for (const [file, slug, label] of reels) {
    const follow = file === 'reel-restaurant'
      ? link('case-buenos-aires', t('See the Buenos Aires Café project', 'Ver el proyecto de Buenos Aires Café'), 'line-link')
      : '<a class="line-link" href="' + social + '">' + t('More from Compass on Instagram', 'Más de Compass en Instagram') + '</a>';
    save(slug, label + ' | Compass Media', description,
      heading(escape(label), '', link('work', t('All work', 'Todos los proyectos'), 'line-link')) +
      '<section class="wrap case-film reel-page">' + film(file, label) + follow + '</section>', 'work');
  }

  for (const p of projects) {
    const [category, angle, narrative] = p[language];
    save(p.slug, p.name + ' | Compass Media', narrative,
      heading(escape(p.name), escape(category), link('work', t('All work', 'Todos los proyectos'), 'line-link')) +
      '<div class="wrap case-layout"><div class="case-intro"><h2>' + angle + '</h2><p class="lead">' + narrative + '</p></div>' +
      picture(p.cover, alt(p, 0), true) + '</div>' +
      '<div class="wrap case-gallery">' + p.gallery.map((img, i) => picture(img, alt(p, i + 1))).join('') + '</div>' +
      (p.reel ? '<section class="wrap case-film"><h2>' + t('From the kitchen', 'Desde la cocina') + '</h2>' + film(p.reel, p.name) + '</section>' : '') +
      '<div class="wrap case-return">' + link('work', t('Back to selected work', 'Volver a los proyectos'), 'line-link') + '</div>', 'work');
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
    heading(t('Let’s talk', 'Hablemos'),
      t('Tell us what you’re working on and where you’d like to take it.', 'Cuéntanos en qué estás trabajando y adónde te gustaría llevarlo.')) +
    '<section class="wrap contact-options"><div><h2>' + t('Email or call', 'Escríbenos o llámanos') +
    '</h2><p><a href="mailto:sandra@compassmedia.io">sandra@compassmedia.io</a><br><a href="tel:+15129004053">512-900-4053</a></p></div><div><h2>' +
    t('Tell us about your project', 'Cuéntanos sobre tu proyecto') + '</h2><p>' +
    t('Use the inquiry form on the Compass Media website.', 'Usa el formulario de contacto en el sitio de Compass Media.') +
    '</p><a class="button" href="https://compassmedia.io/' + t('en_us/contact/', 'es/contact/') + '">' + t('Open contact form', 'Abrir formulario') + '</a></div></section>');

  for (const file of readdirSync(root).filter((file) => file.endsWith('.html'))) {
    const url = new URL(file, root);
    const original = readFileSync(url, 'utf8');
    if (original.includes('editorial.css')) continue;
    const title = original.match(/<title>(.*?)<\/title>/s)?.[1];
    const desc = original.match(/<meta name="description" content="([^"]*)"/)?.[1];
    const main = original.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
    if (!title || !main) throw new Error('Missing original content for ' + file);
    const slug = file.replace(/\.html$/, '');
    const active = slug.startsWith('case-') || slug.startsWith('video-') ? 'work' : slug in serviceNames ||
      services.some((s) => s.slug === slug) ? 'services' : slug === 'thank-you' ? 'contact' : '';
    const content = main.replace(/<div class="crumb">[^<]*<\/div>/g, '')
      .replace(/<section class="section olive"><div class="wrap"><a class="next-link"[\s\S]*?<\/section>/g, '')
      .replace(/\sautoplay\b/g, '');
    save(slug, title.replaceAll('&amp;', '&'), desc?.replaceAll('&amp;', '&') || description, '<div class="legacy">' + content + '</div>', active);
  }
}

buildLanguage(false);
buildLanguage(true);
