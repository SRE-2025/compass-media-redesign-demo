import { writeFileSync } from 'node:fs';
import { projects, services, serviceNames } from './editorial-content.mjs';
import { writeLegacyPages, refreshPreviewSitemap } from './editorial-legacy.mjs';
import { writePortfolioWorksheet } from './editorial-worksheet.mjs';
import { renderNavigation } from './editorial-navigation.mjs';
import { renderReelShelf } from './editorial-reel-shelf.mjs';
import { brandNotes, notesIntro } from './editorial-notes.mjs';
import { filmText } from './editorial-film-text.mjs';
import { renderSpecimen } from './editorial-specimen.mjs';

import { edition, renderEditionHome, renderEditionWork, conceptNext } from './editorial-edition.mjs';
import { renderConcept } from './editorial-concepts.mjs';
import { additionalConcepts, renderAdditional } from './editorial-additional.mjs';
import { renderInterior } from './editorial-interiors.mjs';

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
    const logo = (file) => '<img src="' + assets + file + '" alt="Compass Media" width="154" height="33"><span class="brand-line">' +
      t('Creative Growth Agency', 'Agencia de crecimiento creativo') + '</span>';

    const showInvitation = active !== 'contact' && !['portfolio-selection', 'about', 'privacy-policy', 'cookie-policy'].includes(slug)
      && !projects.some((project) => project.slug === slug);
    const shareAlt = slug === 'index' ? t('Compass Media’s production team on set', 'El equipo de producción de Compass Media en un rodaje') : t('Compass Media concept portfolio with a leather detail from the boutique study', 'Portafolio conceptual de Compass Media junto a un detalle de piel del estudio de boutique');
    const socialPreview = slug === 'portfolio-selection' ? '' : [
      ['og:type', 'website'], ['og:site_name', 'Compass Media'], ['og:locale', es ? 'es_US' : 'en_US'],
      ['og:title', title], ['og:description', description], ['og:url', t(english, spanish)],
      ['og:image', site + (slug === 'index' ? 'assets/compass-crew-share.jpg' : 'assets/compass-concepts-share.jpg')], ['og:image:type', 'image/jpeg'],
      ['og:image:width', '1200'], ['og:image:height', '630'], ['og:image:alt', shareAlt]
    ].map(([property, value]) => '<meta property="' + property + '" content="' + escape(value) + '">').join('\n') +
      '\n<meta name="twitter:card" content="summary_large_image">\n';
    return '<!doctype html>\n<html lang="' + language + '">\n<head>\n' +
      '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n' +
      '<title>' + escape(title) + '</title><meta name="description" content="' + escape(description) + '">\n' +
      socialPreview + '<meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#fbf9f3">\n' +
      '<link rel="icon" href="' + assets + 'compass-icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="' + assets + 'apple-touch-icon.png">\n' +
      '<link rel="canonical" href="' + t(english, spanish) + '"><link rel="alternate" hreflang="en" href="' + english + '"><link rel="alternate" hreflang="es" href="' + spanish + '">\n' +
      '<link rel="preload" as="font" type="font/woff2" crossorigin href="' + assets + 'type/baskervville-latin.woff2"><link rel="preload" as="font" type="font/woff2" crossorigin href="' + assets + 'type/figtree-latin.woff2">\n' +
      '<link rel="stylesheet" href="' + assets + 'editorial.css?v=6"><link rel="stylesheet" href="' + assets + 'navigation.css?v=1">' +
      (slug === identityStudy.slug ? '<link rel="stylesheet" href="' + assets + 'specimen.css?v=1">' : '') +
      (slug === 'index' ? '<link rel="stylesheet" href="' + assets + 'reel-shelf.css?v=1"><script defer src="' + assets + 'reel-shelf.js?v=1"></script>' : '') +
      ((slug === 'work' || edition.some(item => item.slug === slug)) ? '<link rel="stylesheet" href="' + assets + 'concepts.css"><link rel="stylesheet" href="' + assets + 'additional.css">' : '') +
      '<link rel="stylesheet" href="' + assets + 'edition.css?v=2">' +
      (family ? '<link rel="stylesheet" href="' + assets + 'service-detail.css?v=1">' : '') +
      (['services', 'contact', 'about'].includes(slug) ? '<link rel="stylesheet" href="' + assets + 'interiors.css?v=2">' : '') +
      (slug === 'index' ? '<script defer src="' + assets + 'edition.js?v=2"></script>' : '') +
      '<script defer src="' + assets + 'editorial.js?v=4"></script><script defer src="' + assets + 'navigation.js?v=1"></script>\n' +
      '</head><body>\n<a class="skip" href="#main">' + t('Skip to content', 'Ir al contenido') + '</a>\n' +
      renderNavigation({ es, slug, active, contactPath, logo: logo('compass-logo-ink.webp'), toggle }) + '\n<main id="main">' + body + '</main>\n' +
      '<footer class="signature"><div class="wrap">' +
      (showInvitation ? '<div class="footer-call"><h2>' + t('What are you working on?', '¿Qué tienes en mente?') + '</h2>' +
      '<a class="button gold" href="' + contactPath + '">' + t('Talk to Sandra', 'Habla con Sandra') + '</a></div>' : '') +
      '<div class="footer-links"><a class="wordmark" href="index.html">' + logo('compass-logo.webp') + '</a>' +
      '<div><a href="mailto:sandra@compassmedia.io">sandra@compassmedia.io</a><a href="tel:+15129004053">512-900-4053</a></div>' +
      '<div>' + link('work', t('Campaign concepts', 'Conceptos de campaña')) + link('notes', t('Campaign journal', 'Cuaderno de campañas')) + '</div>' +
      '<div><a href="' + social + '">Instagram</a><a href="https://www.facebook.com/compassmediadigital">Facebook</a></div></div>' +
      '<details class="footer-services"><summary>' + t('Browse our services', 'Explora nuestros servicios') + '</summary><ul>' +
      Object.entries(serviceNames).map(([page, names]) => '<li>' + link(page, escape(names[es ? 1 : 0])) + '</li>').join('') +
      '</ul></details><div class="footer-bottom"><small>© ' + new Date().getFullYear() + ' Compass Media · Austin, Texas</small><div>' +
      link('privacy-policy', t('Privacy', 'Privacidad')) + link('cookie-policy', 'Cookies') + toggle + '</div></div></div></footer>\n</body></html>\n';
  }

  const save = (slug, title, desc, body, active) => writeFileSync(new URL(slug + '.html', root), shell(slug, title, desc, body, active), 'utf8');
  const heading = (title, description, before = '') =>
    '<header class="wrap interior-head">' + before + '<h1>' + title + '</h1>' + (description ? '<p class="lead">' + description + '</p>' : '') + '</header>';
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
    ['agency-opening-set', 'interview-setup', t('Framing the interview', 'El encuadre de la entrevista'), t('Follow the camera from a gimbal monitor to a seated interview in this silent behind-the-scenes clip.', 'La cámara pasa del monitor de un estabilizador al encuadre de una entrevista. Un fragmento de rodaje sin sonido.')],
    ['reel-strategy', 'video-strategy-advertising', t('The agency spot', 'El anuncio de Compass'), t('Compass introduces its advertising team in a vertical spot for social. The on-screen text is in English.', 'Compass presenta a su equipo de publicidad en un anuncio vertical para redes, con texto en inglés en pantalla.')],
    ['reel-marketing', 'video-marketing-insights', t('In her own words', 'En sus propias palabras'), t('A client describes her experience working with Compass. The on-screen text is in English.', 'Una clienta cuenta cómo ha sido trabajar con Compass. El video lleva texto en inglés en pantalla.')],

    ['studio-on-location', 'on-location', t('On location', 'En rodaje'), t('A camera, tripod and softbox on location with the Compass crew. A silent excerpt from the shoot.', 'Cámara, trípode y caja de luz en un rodaje del equipo de Compass. El fragmento no tiene sonido.')]
  ];

  save('index', t('Compass Media | Austin Creative Agency for Social, Film and Brand Design', 'Compass Media | Agencia creativa de redes, video y diseño en Austin'), description,
    renderEditionHome({ es, assets, shelf: renderReelShelf({ es, assets, reels }) }));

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
    (['studio-on-location', 'agency-opening-set'].includes(file) ? '.webp' : '.jpg') + '"><source src="' + assets + file + (file === 'reel-strategy' ? '.mp4?v=2' : '.mp4') + '" type="video/mp4"></video>';

  save('work', t('The Concept Portfolio | Compass Media', 'Portafolio de conceptos | Compass Media'),
    t('Explore six independent campaign concepts set in Austin, from fashion and food to retail film.',
      'Explora seis conceptos de campaña independientes ambientados en Austin, desde moda y gastronomía hasta video para comercios.'),
    renderEditionWork({ es, assets }));

  for (const concept of edition) {
    const copy = concept[language];
    const render = additionalConcepts.includes(concept) ? renderAdditional : renderConcept;
    save(concept.slug, concept.brand + ' · ' + copy.title + ' | Compass Media', copy.teaser,
      render({ concept, es, assets }) + conceptNext(concept, es), 'work');
  }

  const agencySpot = reels.find(([file]) => file === 'reel-strategy');
  save('films', t('Studio Films | Compass Media', 'Videos del estudio | Compass Media'),
    t('Go on set with the Compass crew and watch its published social videos.', 'Acompaña al equipo de Compass en un rodaje y mira sus videos para redes.'),
    '<section class="ed-wrap screening-room"><header class="screening-cover"><div class="screening-copy"><p class="agency-local">' +
      t('Compass Media production', 'Producción de Compass Media') + '</p><h1>' +
      t('Studio <em>films.</em>', 'Videos del <em>estudio.</em>') + '</h1><p class="lead">' +
      t('On set, on camera and in the feed. Watch the short films our team shares on Instagram and see how a shot looks from behind the camera.',
        'En el set, frente a la cámara y en tus redes. Mira los videos que publicamos en Instagram y descubre cómo se prepara una toma.') +
      '</p></div><figure class="screening-still">' +
      photo('compass-script-gimbal.webp', t('A producer with a printed script beside a camera operator using a gimbal.', 'Una productora con un guion impreso junto a un operador de cámara con estabilizador.'), true) +
      '<figcaption>' + t('The Compass production team', 'El equipo de producción de Compass') + '</figcaption></figure></header>' +
      '<ul class="ed-screen-list">' + [agencySpot, ...reels.filter(clip => clip !== agencySpot)].map(([, slug, label, summary]) =>
        '<li><a href="' + slug + '.html"><h2>' + escape(label) + '</h2><p>' + escape(summary) +
        '</p><span aria-hidden="true">↗</span></a></li>').join('') + '</ul></section>');

  const draftIdent = ['ident', 'studio-ident', t('Compass motion study', 'Estudio de animación de Compass'),
    t('A motion study of the navy and gold Compass identity, created for this website draft.', 'Una animación de la identidad azul marino y dorada de Compass, creada para este borrador del sitio.')];
  for (const [file, slug, label, summary] of [...reels, draftIdent]) {
    const text = filmText[file];
    const reading = text ? '<details class="film-reading"><summary>' +
      t('Read the on-screen text', 'Leer el texto en español') + '</summary><p>' + escape(text[language]) + '</p></details>' +
      '<a class="line-link film-original" href="' + text.source + '">' + t('Original reel on Instagram', 'Video original en Instagram') + '</a>' : '';
    const sceneList = file === 'reel-strategy' ? '<section class="ed-wrap film-breakdown" data-scene-list><div><p class="agency-local">' +
      t('Published by Compass Media', 'Publicado por Compass Media') + '</p><h2>' + t('Inside the edit', 'El montaje') + '</h2><p>' +
      t('This vertical excerpt runs just under fourteen seconds. The two presenters trade questions before introducing the team.', 'Este fragmento vertical dura poco menos de catorce segundos. Las dos presentadoras se turnan para plantear preguntas antes de presentar al equipo.') +
      '</p></div><ol>' +
      [[0, t('The opening question', 'La primera pregunta'), t('A presenter looks straight into the camera. Large lettering picks out the words “business management.”', 'Una presentadora mira directamente a cámara. La tipografía destaca la frase «gestión del negocio».')],
       [6, t('The ad budget', 'El presupuesto'), t('A cut to the second presenter brings the question back to the cost of advertising.', 'El corte a la segunda presentadora centra la pregunta en el costo de la publicidad.')],
       [10, t('The team’s answer', 'La respuesta del equipo'), t('Compass shifts from the business owner’s questions to a direct introduction.', 'Compass pasa de las preguntas de sus clientes a la presentación del equipo.')]]
      .map(([time, name, explanation]) => '<li><div><span class="film-timestamp">0:' + String(time).padStart(2, '0') + '</span><h3>' + name +
        '</h3></div><p>' + explanation + '</p><button type="button" hidden data-cue="' + time + '" aria-label="' +
        t('Play scene', 'Reproducir escena') + ' · ' + name + '">' + t('Play scene', 'Ver escena') + '</button></li>').join('') +
      '</ol></section>' : '';
    save(slug, label + ' | Compass Media', summary,
      '<article class="wrap film-detail' + (file === 'studio-on-location' ? ' wide-film' : '') + '"><div>' + link('films', t('All studio films', 'Todos los videos'), 'line-link') +
      '<h1>' + escape(label) + '</h1><p class="lead">' + summary + '</p>' + reading + '</div>' + film(file, label) + '</article>' + sceneList, 'films');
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

  const interior = page => renderInterior({ page, es, assets, link: slug => slug + '.html' });
  const servicesIntro = t('Brand design, content production, and digital campaigns. Choose a starting point for your next brief.',
    'Diseño de marca, producción de contenido y campañas digitales. Encuentra un punto de partida para tu próximo proyecto.');
  save('services', t('Creative & Marketing Services | Compass Media', 'Servicios creativos y de marketing | Compass Media'), servicesIntro,
    interior('services'));

  const aboutIntro = t('Founded in Austin in 2017, Compass Media is a women-led studio with a team spanning brand design, production, and media planning.',
    'Compass Media nació en Austin en 2017. Somos un estudio liderado por mujeres que reúne diseño de marca, producción y planificación de medios.');
  save('about', t('The Austin Studio | Compass Media', 'El estudio en Austin | Compass Media'), aboutIntro,
    interior('studio'));

  save('contact', t('Start a Project | Compass Media', 'Inicia un proyecto | Compass Media'),
    t('Tell the Austin studio about your brand, content, or campaign brief.', 'Cuéntale al estudio en Austin tu idea de marca, contenido o campaña.'),
    interior('contact'));

  writeLegacyPages({ es, root, site, save, heading, link });
  writePortfolioWorksheet({ es, assets, save });
}

buildLanguage(false);
buildLanguage(true);
refreshPreviewSitemap(dist, site);
