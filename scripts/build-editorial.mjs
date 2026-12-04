import { writeFileSync } from 'node:fs';
import { projects, services, serviceNames } from './editorial-content.mjs';
import { writeLegacyPages, refreshPreviewSitemap } from './editorial-legacy.mjs';
import { writePortfolioWorksheet } from './editorial-worksheet.mjs';
import { renderInquiry } from './editorial-inquiry.mjs';
import { renderNavigation } from './editorial-navigation.mjs';
import { renderReelShelf } from './editorial-reel-shelf.mjs';
import { renderStudio, renderServiceQuote } from './editorial-studio.mjs';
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


  function shell(slug, title, description, body, active = slug) {
    const english = site + (slug === 'index' ? '' : slug + '.html');
    const spanish = site + 'es/' + (slug === 'index' ? '' : slug + '.html');
    const other = (es ? '../' : 'es/') + slug + '.html';
    const toggle = '<a class="language" href="' + other + '" lang="' + t('es', 'en') + '">' + t('Español', 'English') + '</a>';
    const family = active === 'services' && services.find((service) => service.slug === slug || service[language][2].includes(slug));
    const inquiryService = family?.slug || projects.find((project) => project.slug === slug)?.serviceSlug;
    const contactPath = inquiryService ? 'contact.html?service=' + inquiryService : 'contact.html';
    const logo = '<img src="' + assets + 'compass-logo.webp" alt="Compass Media" width="154" height="33"><span class="brand-line">' +
      t('Creative Growth Agency', 'Agencia de crecimiento creativo') + '</span>';

    const showInvitation = active !== 'contact' && !['portfolio-selection', 'about', 'privacy-policy', 'cookie-policy'].includes(slug)
      && !projects.some((project) => project.slug === slug);
    const shareAlt = t('Compass Media wordmark beside a photograph of the crew reviewing a shot', 'Logotipo de Compass Media junto a una foto del equipo revisando una toma');
    const socialPreview = slug === 'portfolio-selection' ? '' : [
      ['og:type', 'website'], ['og:site_name', 'Compass Media'], ['og:locale', es ? 'es_US' : 'en_US'],
      ['og:title', title], ['og:description', description], ['og:url', t(english, spanish)],
      ['og:image', site + 'assets/compass-crew-share.jpg'], ['og:image:type', 'image/jpeg'],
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
      '<link rel="stylesheet" href="' + assets + 'editorial.css?v=6"><link rel="stylesheet" href="' + assets + 'navigation.css?v=1">' +
      (['work', identityStudy.slug].includes(slug) ? '<link rel="stylesheet" href="' + assets + 'specimen.css?v=1">' : '') +
      (['index', 'work'].includes(slug) ? '<link rel="stylesheet" href="' + assets + 'reel-shelf.css?v=1"><script defer src="' + assets + 'reel-shelf.js?v=1"></script>' : '') +
      '<script defer src="' + assets + 'editorial.js?v=3"></script><script defer src="' + assets + 'navigation.js?v=1"></script>\n' +
      '</head><body>\n<a class="skip" href="#main">' + t('Skip to content', 'Ir al contenido') + '</a>\n' +
      renderNavigation({ es, slug, active, contactPath, logo, toggle }) + '\n<main id="main">' + body + '</main>\n' +
      '<footer class="signature"><div class="wrap">' +
      (showInvitation ? '<div class="footer-call"><h2>' + t('Talk with Sandra at Compass.', 'Habla con Sandra en Compass.') + '</h2>' +
      '<a class="button gold" href="' + contactPath + '">' + t('Send a project brief', 'Cuéntanos tu proyecto') + '</a></div>' : '') +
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

  const reels = [
    ['reel-strategy', 'video-strategy-advertising', t('The agency spot', 'El anuncio de Compass'), t('Compass introduces its advertising team in a vertical spot for social. The on-screen text is in English.', 'Compass presenta a su equipo de publicidad en un anuncio vertical para redes, con texto en inglés en pantalla.')],
    ['reel-marketing', 'video-marketing-insights', t('In her own words', 'En sus propias palabras'), t('A client describes her experience working with Compass. The on-screen text is in English.', 'Una clienta cuenta cómo ha sido trabajar con Compass. El video lleva texto en inglés en pantalla.')],
    ['ident', 'studio-ident', t('Compass in motion', 'Compass en movimiento'), t('The studio’s navy and gold identity in motion.', 'La identidad azul marino y dorada del estudio, en movimiento.')],
    ['studio-on-location', 'on-location', t('On location', 'En rodaje'), t('A camera, a tripod and a softbox on location with the Compass crew. A silent excerpt from the November shoot.', 'Cámara, trípode y caja de luz durante un rodaje del equipo de Compass. Fragmento sin sonido de la sesión de noviembre.')]
  ];

  const homeServices = [
    ['social-content', t('Social media & content', 'Redes sociales y contenido'),
      t('Shoot days, short-form video and a publishing calendar for your channels.', 'Sesiones de producción, videos cortos y un calendario de publicaciones para tus canales.')],
    ['brand-web', t('Brand identity & websites', 'Identidad de marca y sitios web'),
      t('A visual identity, a working design guide and a website built around your offer.', 'Una identidad visual, una guía para tu equipo y un sitio web que presenta lo que ofreces.')],
    ['ads-video', t('Paid campaigns', 'Campañas publicitarias'),
      t('Ad creative, Google and Meta placements, and landing pages for the people who click.', 'Piezas creativas, anuncios en Google y Meta y páginas de destino para quienes hacen clic.')]
  ];
  save('index', t('Compass Media | Social Media & Brand Films in Austin', 'Compass Media | Redes sociales y videos de marca en Austin'), description,
    '<section class="agency-cover"><div class="cover-layout"><div class="cover-copy"><p class="cover-location">' +
    t('Creative agency in Austin, Texas', 'Agencia creativa en Austin, Texas') + '</p><h1>' +
    t('Social campaigns<br><span>&amp;</span> brand films.', 'Campañas en redes<br><span>y</span> videos de marca.') + '</h1><p class="cover-intro">' +
    t('We plan shoots around your launch calendar, edit the footage for each channel and manage your ads on Google and Meta.',
      'Planificamos el rodaje según tus fechas de lanzamiento, editamos el video para cada canal y gestionamos tus anuncios en Google y Meta.') +
    '</p><a class="cover-action" href="#studio-reels"><span class="cover-play" aria-hidden="true"></span>' +
    t('Watch our reels', 'Ver nuestros reels') + '</a></div><figure class="cover-image">' +
    photo('compass-shoot-portrait.webp', t('A woman smiles beside a Compass camera operator as they review a shot.',
      'Una mujer sonríe junto al camarógrafo de Compass mientras revisan una toma.'), true) +
    '</figure></div></section>' +
    renderReelShelf({ es, assets, reels }) +
    '<section class="wrap capabilities-brief"><div><h2>' + t('What we do', 'Qué hacemos') + '</h2>' +
    link('services', t('Explore our services', 'Ver todos los servicios'), 'line-link') + '</div><div class="capability-rows">' +
    homeServices.map(([slug, title, text]) => '<article><h3>' + link(slug, escape(title)) + '</h3><p>' + escape(text) + '</p></article>').join('') +
    '</div></section>' + renderServiceQuote({ es }));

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

  const film = (file, label) => '<video controls playsinline preload="none" aria-label="' + escape(label) + '" poster="' + assets + file +
    (file === 'studio-on-location' ? '.webp' : '.jpg') + '"><source src="' + assets + file + (file === 'reel-strategy' ? '.mp4?v=2' : '.mp4') + '" type="video/mp4"></video>';

  const workIntro = t('Studio reels, logo designs from the Compass archive and three self-initiated design studies.',
    'Reels del estudio, logotipos del archivo de Compass y tres estudios de diseño de iniciativa propia.');
  save('work', t('Films & Design | Compass Media', 'Videos y diseño | Compass Media'), workIntro,
    '<header class="wrap collection-head"><h1>' + t('Films & design', 'Videos y diseño') + '</h1><p class="lead">' +
    workIntro + '</p></header>' + renderReelShelf({ es, assets, reels, portfolioLink:false }) + renderArchive({ es, assets }) +
    '<section class="concept-collection"><div class="wrap portfolio"><h2>' + t('Design studies', 'Estudios de diseño') + '</h2><p>' +
    t('Three studio concepts in identity, product and outdoor advertising.', 'Tres conceptos de estudio sobre identidad, producto y publicidad exterior.') +
    '</p>' + selected([identityStudy, ...projects.filter((p) => p !== identityStudy)], 3) + '</div></section>');

  for (const [file, slug, label, summary] of reels) {
    const text = filmText[file];
    const reading = text ? '<details class="film-reading"><summary>' +
      t('Read the on-screen text', 'Leer el texto en español') + '</summary><p>' + escape(text[language]) + '</p></details>' +
      '<a class="line-link film-original" href="' + text.source + '">' + t('Original reel on Instagram', 'Video original en Instagram') + '</a>' : '';
    save(slug, label + ' | Compass Media', summary,
      '<article class="wrap film-detail' + (file === 'studio-on-location' ? ' wide-film' : '') + '"><div>' + link('work', t('Back to portfolio', 'Volver al portafolio'), 'line-link') +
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
    '<div class="wrap service-index">' + serviceRows(true) + '</div>' + renderServiceQuote({ es }));

  const aboutIntro = t('Founded in Austin in 2017, Compass Media is a women-led studio with a team spanning brand design, production, and media planning.',
    'Compass Media nació en Austin en 2017. Somos un estudio liderado por mujeres que reúne diseño de marca, producción y planificación de medios.');
  save('about', t('The Austin Studio | Compass Media', 'El estudio en Austin | Compass Media'), aboutIntro,
    renderStudio({ es, assets }));

  save('contact', t('Start a Project | Compass Media', 'Inicia un proyecto | Compass Media'),
    t('Tell the Austin studio about your brand, content, or campaign brief.', 'Cuéntale al estudio en Austin tu idea de marca, contenido o campaña.'),
    renderInquiry({ es, assets, services }));

  writeLegacyPages({ es, root, site, save, heading, link });
  writePortfolioWorksheet({ es, assets, save });
}

buildLanguage(false);
buildLanguage(true);
refreshPreviewSitemap(dist, site);
