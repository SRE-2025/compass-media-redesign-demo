import { writeFileSync } from 'node:fs';
import { projects, services, serviceNames } from './editorial-content.mjs';
import { writeLegacyPages, refreshPreviewSitemap } from './editorial-legacy.mjs';
import { writePortfolioWorksheet } from './editorial-worksheet.mjs';
import { renderInquiry } from './editorial-inquiry.mjs';
import { brandNotes, notesIntro } from './editorial-notes.mjs';
import { renderArchive } from './editorial-archive.mjs';
import { filmText } from './editorial-film-text.mjs';
import { renderSpecimen, renderSpecimenCover } from './editorial-specimen.mjs';

const dist = new URL('../dist/', import.meta.url);
const site = 'https://sre-2025.github.io/compass-media-redesign-demo/';
const social = 'https://www.instagram.com/compassmediadigital/';
const identityStudy = projects.find((project) => project.slug === 'study-brand-identity');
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
    ['notes', t('Notes', 'Notas')], ['about', t('Studio', 'Estudio')], ['contact', t('Contact', 'Contacto')]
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
    const shareAlt = t('Compass Media wordmark beside a still from a shoot under a stone arch', 'Logotipo de Compass Media junto a una imagen del rodaje bajo un arco de piedra');
    const socialPreview = slug === 'portfolio-selection' ? '' : [
      ['og:type', 'website'], ['og:site_name', 'Compass Media'], ['og:locale', es ? 'es_US' : 'en_US'],
      ['og:title', title], ['og:description', description], ['og:url', t(english, spanish)],
      ['og:image', site + 'assets/compass-shoot-share.jpg'], ['og:image:type', 'image/jpeg'],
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
      '<link rel="stylesheet" href="' + assets + 'editorial.css?v=5">' +
      (['index', 'work', identityStudy.slug].includes(slug) ? '<link rel="stylesheet" href="' + assets + 'specimen.css?v=1">' : '') +
      '<script defer src="' + assets + 'editorial.js?v=2"></script>\n' +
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
      '<details class="footer-services"><summary>' + t('Browse our services', 'Explora nuestros servicios') + '</summary><ul>' +
      Object.entries(serviceNames).map(([page, names]) => '<li>' + link(page, escape(names[es ? 1 : 0])) + '</li>').join('') +
      '</ul></details><div class="footer-bottom"><small>© ' + new Date().getFullYear() + ' Compass Media · Austin, Texas</small><div>' +
      link('privacy-policy', t('Privacy', 'Privacidad')) + link('cookie-policy', 'Cookies') + toggle + '</div></div></div></footer>\n</body></html>\n';
  }

  const save = (slug, title, desc, body, active) => writeFileSync(new URL(slug + '.html', root), shell(slug, title, desc, body, active), 'utf8');
  const heading = (title, description, before = '') =>
    '<header class="wrap interior-head">' + before + '<h1>' + title + '</h1>' + (description ? '<p class="lead">' + description + '</p>' : '') + '</header>';
  const selected = (items, level, className = '') => '<div class="project-grid ' + className + '">' + items.map((p) => {
    const copy = p[language];
    const cover = p === identityStudy ? renderSpecimenCover({ es }) : picture(p.cover, copy.alt);
    return '<article class="project"><a href="' + p.slug + '.html">' + cover +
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
  const notesTitle = t('Campaign notes', 'Notas de campaña');
  const noteRows = (full = false) => '<div class="note-list">' + brandNotes.map((note) => {
    const copy = note[language];
    const titleTag = full ? 'h2' : 'h3';
    return '<article><a class="note-row" href="' + note.slug + '.html">' +
      '<span class="note-byline">' + escape(note.brand) + ' <span>' + escape(note.campaign) + ' · ' + note.year + '</span></span>' +
      '<div><' + titleTag + '>' + escape(copy.title) + '</' + titleTag + '>' +
      (full ? '<p>' + escape(copy.summary) + '</p>' : '') + '</div></a></article>';
  }).join('') + '</div>';

  save('index', t('Compass Media | Creative & Advertising Agency in Austin', 'Compass Media | Agencia creativa y de publicidad en Austin'), description,
    '<section class="wrap studio-opening"><div class="studio-pitch"><p class="dateline">' +
    t('Austin, Texas · Since 2017', 'Austin, Texas · Desde 2017') + '</p><h1>' +
    t('The ad is only half the job.', 'El anuncio es solo el principio.') + '</h1><p class="lead">' +
    t('We shoot the footage, run the ads and design the page your customer lands on. Before we pick up a camera, we ask what you want that person to do next.',
      'Grabamos el video, gestionamos los anuncios y diseñamos la página de destino. Antes de grabar, te preguntamos qué quieres que haga tu cliente después del clic.') +
    '</p><div class="opening-actions">' + link('contact', t('Tell us about your project', 'Cuéntanos tu proyecto'), 'button') +
    link('work', t('Explore our work', 'Ver proyectos'), 'line-link') + '</div></div>' +
    '<figure class="studio-shot"><div class="shoot-screen" data-shoot><video controls playsinline muted preload="none" poster="' + assets +
    'studio-on-location.webp" aria-label="' + t('Silent film of a Compass shoot with a camera and tripod on location', 'Video sin sonido de un rodaje de Compass con cámara y trípode en locación') +
    '"><source src="' + assets + 'studio-on-location.mp4" type="video/mp4"></video>' +
    '<button class="shoot-play" type="button" hidden><span class="play-triangle" aria-hidden="true"></span>' +
    t('Watch on set', 'Ver el rodaje') + '</button></div>' +
    '<figcaption><strong>' + t('On location with Compass', 'En rodaje con Compass') + '</strong><span>' +
    t('November 2026', 'Noviembre de 2026') + '</span></figcaption></figure></section>' +
    '<section class="workbench"><div class="wrap workbench-inner"><div class="workbench-copy"><p class="dateline">' +
    t('From the design desk', 'Desde el estudio de diseño') + '</p><h2>' + t('An invitation you have to unfold.', 'Una invitación para desplegar.') +
    '</h2><p>' + t('For One Sheet, an imagined paper exhibition, a single fold became the whole identity. Open the invitation and see how the same crease works on a phone.',
      'Para Una hoja, una exposición imaginaria de papel, un solo pliegue dio forma a toda la identidad. Abre la invitación y descubre cómo funciona ese doblez en la pantalla de un teléfono.') +
    '</p>' + link(identityStudy.slug, t('Open the design study', 'Abrir el estudio de diseño'), 'line-link') + '</div>' +
    '<a class="specimen-preview" href="' + identityStudy.slug + '.html" aria-label="' +
    t('View the One Sheet invitation design study', 'Ver el estudio de diseño de la invitación Una hoja') + '">' +
    renderSpecimenCover({ es }) + '</a></div></section>' +
    '<section class="wrap journal-strip"><div class="journal-intro"><h2>' + notesTitle + '</h2><p>' +
    t('A closer look at the choices behind other companies’ campaigns.', 'Una mirada a las decisiones detrás de las campañas de otras empresas.') +
    '</p></div>' + noteRows() + '</section>');

  save('notes', notesTitle + ' | Compass Media', notesIntro[language],
    '<section class="wrap notes-index">' + '<div class="collection-head"><h1>' + notesTitle + '</h1><p class="lead">' +
    escape(notesIntro[language]) + '</p></div>' + noteRows(true) + '</section>');

  for (const [index, note] of brandNotes.entries()) {
    const copy = note[language];
    const next = brandNotes[(index + 1) % brandNotes.length];
    save(note.slug, note.brand + ' — ' + copy.title + ' | Compass Media', copy.summary,
      '<article class="wrap notebook"><header>' + link('notes', notesTitle, 'line-link') +
      '<p class="dateline">' + t('Independent campaign commentary', 'Análisis independiente de campaña') + '</p><h1>' + escape(copy.title) + '</h1>' +
      '<p class="note-deck">' + escape(copy.summary) + '</p></header><div class="notebook-reading"><aside class="note-credit"><dl>' +
      [[t('Company', 'Empresa'), note.brand], [t('Campaign', 'Campaña'), note.campaign], [t('Launched', 'Lanzamiento'), String(note.year)]].map(([label, value]) =>
        '<div><dt>' + label + '</dt><dd>' + escape(value) + '</dd></div>').join('') + '</dl></aside><div class="note-text">' +
      '<section><h2>' + t('The decision', 'La decisión') + '</h2><p>' + escape(copy.decision) + '</p>' +
      '<a class="line-link note-source" href="' + note.source + '">' + escape(copy.sourceLabel) + '</a></section>' +
      '<section><h2>' + t('Our take', 'Nuestra lectura') + '</h2><p>' + escape(copy.reading) + '</p></section>' +
      '<section><h2>' + t('For your next brief', 'Para tu próxima campaña') + '</h2><p>' + escape(copy.application) + '</p></section>' +
      '<div class="study-next"><span>' + t('Next note', 'Siguiente nota') + '</span>' +
      link(next.slug, escape(next.brand) + ' · ' + escape(next.campaign), 'line-link') + '</div></div></div></article>', 'notes');
  }

  const reels = [
    ['ident', 'studio-ident', t('Light into form', 'De la luz a la forma'), t('An original motion study in Compass navy and gold.', 'Un estudio de movimiento en los tonos azul marino y dorado de Compass.')],
    ['reel-strategy', 'video-strategy-advertising', t('A word from Compass', 'Un mensaje de Compass'), t('A short excerpt from the studio’s own promotional reel. The text appears on screen in English.', 'Un fragmento del video de presentación del estudio, con texto en inglés en pantalla.')],
    ['reel-marketing', 'video-marketing-insights', t('A client’s perspective', 'La voz de una clienta'), t('A client describes her experience working with Compass. The text appears on screen in English.', 'Una clienta cuenta cómo ha sido trabajar con Compass. El video lleva texto en inglés en pantalla.')]
  ];
  const film = (file, label) => '<video controls playsinline preload="none" aria-label="' + escape(label) + '" poster="' + assets + file +
    '.jpg"><source src="' + assets + file + (file === 'reel-strategy' ? '.mp4?v=2' : '.mp4') + '" type="video/mp4"></video>';

  const workIntro = t('Explore a print invitation, a product launch and an outdoor campaign. These self-initiated concepts sit alongside our studio films and logo archive.',
    'Explora una invitación impresa, un lanzamiento de producto y una campaña de publicidad exterior. Estos conceptos de estudio acompañan nuestros videos y el archivo de logotipos.');
  save('work', t('Design Studies, Studio Films & Logos | Compass Media', 'Estudios de diseño, videos y logotipos | Compass Media'), workIntro,
    '<header class="wrap collection-head"><h1>' + t('From the studio', 'Desde el estudio') + '</h1><p class="lead">' +
    workIntro + '</p></header>' +
    '<section class="wrap portfolio"><h2 class="work-subhead">' + t('Concept studies', 'Estudios conceptuales') + '</h2>' +
    selected([identityStudy, ...projects.filter((p) => p !== identityStudy)], 3) + '</section>' +
    '<section class="motion"><div class="wrap motion-layout"><div class="motion-copy"><h2>' + t('Studio films', 'Videos del estudio') + '</h2><p>' +
    t('A motion study, a short studio introduction and a client’s own words.', 'Un estudio de movimiento, una presentación del equipo y las palabras de una clienta.') +
    '</p><a class="line-link" href="' + social + '">' + t('More on Instagram', 'Más en Instagram') + '</a></div>' +
    '<div class="reels" tabindex="0" role="region" aria-label="' + t('Studio films', 'Videos del estudio') + '">' +
    reels.map(([file, slug, label]) => '<article>' + film(file, label) + '<h3>' + link(slug, escape(label)) + '</h3></article>').join('') +
    '</div></div></section>' + renderArchive({ es, assets }));

  for (const [file, slug, label, summary] of reels) {
    const text = filmText[file];
    const reading = text ? '<details class="film-reading"><summary>' +
      t('Read the on-screen text', 'Leer el texto en español') + '</summary><p>' + escape(text[language]) + '</p></details>' +
      '<a class="line-link film-original" href="' + text.source + '">' + t('Original reel on Instagram', 'Video original en Instagram') + '</a>' : '';
    save(slug, label + ' | Compass Media', summary,
      '<article class="wrap film-detail"><div>' + link('work', t('Back to portfolio', 'Volver al portafolio'), 'line-link') +
      '<h1>' + escape(label) + '</h1><p class="lead">' + summary + '</p>' + reading + '</div>' + film(file, label) + '</article>', 'work');
  }

  for (const [index, p] of projects.entries()) {
    const copy = p[language];
    const next = projects[(index + 1) % projects.length];
    save(p.slug, copy.name + t(' | Concept Study | Compass Media', ' | Estudio conceptual | Compass Media'), copy.brief,
      '<article class="wrap study"><header class="study-head">' + link('work', t('Back to portfolio', 'Volver al portafolio'), 'line-link') +
      '<div class="study-title"><div><p class="eyebrow">' + t('Concept study', 'Estudio conceptual') + ' · ' + escape(copy.category) +
      '</p><h1>' + escape(copy.name) + '</h1></div><p class="lead">' + escape(copy.brief) + '</p></div></header>' +
      (p === identityStudy ? renderSpecimen({ es }) :
        '<div class="study-image">' + picture(p.feature?.image || p.cover, p.feature?.[language] || copy.alt, true) + '</div>' +
        '<div class="study-notes"><div><h2>' + t('Creative direction', 'Dirección creativa') + '</h2><p>' + escape(copy.direction) + '</p></div>' +
        '<a class="line-link" href="contact.html?service=' + p.serviceSlug + '">' + t('Discuss a similar project', 'Hablemos de un proyecto similar') + '</a></div>' +
        '<section class="study-formats"><h2>' + t('Across formats', 'En distintos formatos') + '</h2><dl>' +
        copy.executions.map(([format, treatment]) => '<div><dt>' + escape(format) + '</dt><dd>' + escape(treatment) + '</dd></div>').join('') + '</dl></section>') +
      (p === identityStudy ? '<div class="specimen-enquiry"><a class="line-link" href="contact.html?service=brand-web">' +
        t('Discuss a brand identity project', 'Hablemos de tu identidad de marca') + '</a></div>' : '') +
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
    '<section class="wrap about-layout"><figure class="about-crew">' +
    photo('studio-camera-team.webp', t('Two crew members frame a shot beside a softbox, one wearing a Compass Media shirt.',
      'Dos integrantes del equipo encuadran una toma junto a una caja de luz. Uno lleva una camiseta de Compass Media.'), true) +
    '<figcaption>' + t('The Compass crew preparing a shot.', 'El equipo de Compass preparando una toma.') + '</figcaption></figure>' +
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
