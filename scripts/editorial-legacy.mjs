import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { services, serviceNames } from './editorial-content.mjs';

// Keep bookmarks from earlier drafts usable while Compass chooses its portfolio.
const retiredCases = [
  'apex', 'bon-balm', 'buenos-aires', 'colvital', 'dentprax', 'elite-foot',
  'farandula', 'grupo-smile', 'kakao', 'le-gourmet', 'milk-tea'
];

const capabilities = {
  'social-media': {
    en: ['Give people a reason to follow your brand and a familiar voice to come back to.', [
      ['Editorial direction', 'Define the role of each channel, the voice of the brand, and a calendar your team can plan around.'],
      ['Photography and short films', 'Plan and produce original stills and video, with edits made for the way each platform is watched.'],
      ['Publishing and reporting', 'Manage the publishing schedule, respond to the community, and use audience response to guide the next round.']
    ]],
    es: ['Dale a tu audiencia una razón para seguirte y una voz que pueda reconocer.', [
      ['Dirección editorial', 'Definimos la función de cada canal, la voz de la marca y un calendario que ayude a tu equipo a planificar.'],
      ['Fotografía y video corto', 'Planificamos y producimos fotos y videos originales, con ediciones pensadas para cada plataforma.'],
      ['Publicación y análisis', 'Coordinamos el calendario, atendemos a la comunidad y usamos la respuesta del público para orientar las siguientes piezas.']
    ]]
  },
  'brand-design': {
    en: ['Build an identity that teams can recognize, use, and carry across markets.', [
      ['Positioning', 'Agree on the audience, promise, and point of difference before the first visual exploration.'],
      ['Visual identity', 'Develop logo variations, color, typography, and art direction as a complete family.'],
      ['Brand guidelines', 'Put the essentials in a practical guide with examples for the people using it every day.']
    ]],
    es: ['Construimos una identidad que tus equipos puedan reconocer, aplicar y llevar a otros mercados.', [
      ['Posicionamiento', 'Definimos el público, la promesa y el valor diferencial antes de explorar el diseño.'],
      ['Identidad visual', 'Desarrollamos variantes de logotipo, color, tipografía y dirección de arte como un conjunto.'],
      ['Manual de marca', 'Documentamos lo esencial en una guía con ejemplos para quienes trabajan con la marca a diario.']
    ]]
  },
  'graphic-design': {
    en: ['Give campaign and sales teams a consistent family of materials, from the screen to the printed page.', [
      ['Campaign artwork', 'Develop a central visual idea and adapt it for the channels on the media plan.'],
      ['Sales and print', 'Design presentations, print materials, and digital assets around the information people need.'],
      ['Production files', 'Deliver templates and finished files in the formats your teams and vendors can use.']
    ]],
    es: ['Damos a los equipos de campañas y ventas materiales coherentes para formatos digitales e impresos.', [
      ['Diseño de campaña', 'Desarrollamos una idea visual central y la adaptamos a los canales del plan de medios.'],
      ['Materiales de venta e impresos', 'Diseñamos presentaciones, impresos y piezas digitales a partir de la información que necesita tu público.'],
      ['Archivos de producción', 'Entregamos plantillas y archivos finales en los formatos que utilizan tus equipos y proveedores.']
    ]]
  },
  'web-design': {
    en: ['Make it easy for the people visiting your website to find an answer and take the next step.', [
      ['Website strategy', 'Identify audiences and priorities, then map the paths between a first visit and an inquiry.'],
      ['Structure and design', 'Organize the content and design responsive page layouts around real customer questions.'],
      ['Launch support', 'Prepare content, test the experience on different screens, and hand over the materials your team needs.']
    ]],
    es: ['Ayudamos a quienes visitan tu sitio a encontrar respuestas y dar el siguiente paso.', [
      ['Estrategia web', 'Identificamos públicos y prioridades y trazamos las rutas entre la primera visita y una consulta.'],
      ['Estructura y diseño', 'Organizamos el contenido y diseñamos páginas adaptables a partir de las preguntas de tus clientes.'],
      ['Apoyo al lanzamiento', 'Preparamos el contenido, revisamos la experiencia en distintas pantallas y entregamos los materiales a tu equipo.']
    ]]
  },
  'digital-marketing-strategies': {
    en: ['Decide where to invest and what success should look like before a campaign goes live.', [
      ['Audience and message', 'Identify whom the campaign needs to reach and what will matter to them.'],
      ['Channel plan', 'Give each channel a clear job and build a content calendar around the launch.'],
      ['Measurement', 'Agree on the signals to watch and set a rhythm for reviewing and refining the work.']
    ]],
    es: ['Definimos dónde invertir y cómo evaluar el éxito antes de lanzar una campaña.', [
      ['Público y mensaje', 'Identificamos a quién debe llegar la campaña y qué le importa a ese público.'],
      ['Plan de canales', 'Asignamos una función a cada canal y organizamos el calendario de contenidos en torno al lanzamiento.'],
      ['Medición', 'Acordamos qué indicadores revisar y con qué frecuencia evaluar y ajustar el trabajo.']
    ]]
  },
  'advertising-campaigns': {
    en: ['Connect the idea in the ad to the experience that follows the click.', [
      ['Creative concept', 'Shape a message and visual idea with room for different audiences and formats.'],
      ['Paid media', 'Prepare the creative for social and search placements, then align each ad with its landing page.'],
      ['Campaign review', 'Compare response across placements to inform changes in creative and spend.']
    ]],
    es: ['Conectamos la idea del anuncio con la experiencia que sigue al clic.', [
      ['Concepto creativo', 'Damos forma a una idea visual y un mensaje que funcionen para distintos públicos y formatos.'],
      ['Medios pagados', 'Adaptamos las piezas para redes y buscadores y alineamos cada anuncio con su página de destino.'],
      ['Revisión de campaña', 'Comparamos la respuesta por canal para orientar ajustes en las piezas y en la inversión.']
    ]]
  },
  'lead-generation': {
    en: ['Build a clearer path between a first expression of interest and a useful sales conversation.', [
      ['Offer and audience', 'Define the offer and identify the people most likely to value it.'],
      ['Landing experience', 'Carry the message through the campaign, landing page, and inquiry form.'],
      ['Handoff and reporting', 'Route inquiries to the right team and review the quality of the conversations they generate.']
    ]],
    es: ['Facilitamos el paso entre una primera muestra de interés y una conversación comercial relevante.', [
      ['Oferta y público', 'Definimos la oferta e identificamos a las personas para quienes tiene más valor.'],
      ['Experiencia de destino', 'Mantenemos un mensaje coherente en la campaña, la página de destino y el formulario.'],
      ['Seguimiento y análisis', 'Dirigimos las consultas al equipo adecuado y revisamos la calidad de las conversaciones que generan.']
    ]]
  },
  'social-messaging-bots': {
    en: ['Help people reach the right answer or person when they message your brand.', [
      ['Conversation mapping', 'Identify common requests and map the shortest useful response to each one.'],
      ['Messaging flows', 'Design clear prompts and responses for Facebook, Instagram, or WhatsApp.'],
      ['Human handoff', 'Build in a route to your team for questions that need individual attention.']
    ]],
    es: ['Ayudamos a las personas a encontrar una respuesta o a hablar con quien pueda atenderlas.', [
      ['Mapa de conversaciones', 'Identificamos las consultas habituales y la respuesta más directa para cada una.'],
      ['Flujos de mensajes', 'Diseñamos preguntas y respuestas claras para Facebook, Instagram o WhatsApp.'],
      ['Atención personal', 'Incorporamos una vía para hablar con tu equipo cuando la consulta requiere atención individual.']
    ]]
  },
  'healthcare-marketing': {
    en: ['Help patients understand a practice, its services, and what to expect before a visit.', [
      ['Practice communication', 'Clarify specialties and services in language patients and families can use.'],
      ['Educational content', 'Develop useful material with a review process that involves the practice.'],
      ['Patient experience', 'Connect local discovery, website information, and the steps toward an appointment.']
    ]],
    es: ['Ayudamos a los pacientes a conocer la práctica médica, sus servicios y qué esperar antes de su visita.', [
      ['Comunicación de la práctica', 'Explicamos especialidades y servicios en un lenguaje claro para pacientes y familias.'],
      ['Contenido educativo', 'Desarrollamos materiales útiles con un proceso de revisión en el que participa el equipo médico.'],
      ['Experiencia del paciente', 'Conectamos la búsqueda local, la información del sitio y los pasos para solicitar una cita.']
    ]]
  }
};

function redirect(root, site, es, from, to, label) {
  const destination = to + '.html';
  const canonical = new URL((es ? 'es/' : '') + destination, site);
  const html = `<!doctype html>
<html lang="${es ? 'es' : 'en'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="0;url=${destination}">
<link rel="canonical" href="${canonical}"><title>${label} | Compass Media</title>
<link rel="stylesheet" href="${es ? '../' : ''}assets/editorial.css">
</head><body><main class="wrap interior-head"><h1>Compass Media</h1><p class="lead"><a href="${destination}">${label}</a></p></main></body></html>
`;
  writeFileSync(new URL(from + '.html', root), html);
}

export function writeLegacyPages({ es, root, site, save, heading, link }) {
  const lang = es ? 'es' : 'en';
  const t = (english, spanish) => es ? spanish : english;
  const back = link('services', t('All services', 'Todos los servicios'), 'line-link');

  const examples = {
    'brand-web': [
      'study-brand-identity',
      t('Explore how one visual choice carries from paper to screen in our interactive identity concept.',
        'Explora cómo una decisión visual pasa del papel a la pantalla en nuestro concepto interactivo de identidad.'),
      t('Explore One Sheet', 'Explorar Una hoja')
    ],
    'social-content': [
      'video-marketing-insights',
        t('A customer can describe the experience in words a brand would never choose for itself. See how Compass filmed one client’s account for social.',
          'Una clienta puede explicar su experiencia con palabras que la propia marca nunca elegiría. Así se ve su testimonio en redes.'),
        t('Watch the client testimonial', 'Ver el testimonio')
    ],
    'ads-video': [
      'video-strategy-advertising',
        t('See how the studio introduces its advertising services in a short vertical spot.',
          'Mira cómo el estudio presenta sus servicios publicitarios en un anuncio vertical breve.'),
        t('Watch the studio spot', 'Ver el anuncio del estudio')
    ]
  };
  const details = (headingText, rows, example = '') =>
    '<section class="wrap split-section"><div><h2>' + headingText + '</h2>' + example + '</div><div class="service-list">' +
    rows.map(([title, text]) => '<article><h3>' + title + '</h3><p>' + text + '</p></article>').join('') +
    '</div></section>';

  for (const service of services) {
    const [name, description, slugs] = service[lang];
    const rows = slugs.map((slug) => [link(slug, serviceNames[slug][es ? 1 : 0]), capabilities[slug][lang][0]]);
    const [page, context, label] = examples[service.slug];
    const example = '<aside class="service-example"><p>' + context + '</p>' + link(page, label, 'line-link') + '</aside>';
    save(service.slug, name + ' | Compass Media', description,
      heading(name, description, back) + details(t('Our services', 'Nuestros servicios'), rows, example), 'services');

    for (const slug of slugs) {
      const title = serviceNames[slug][es ? 1 : 0];
      const [summary, deliverables] = capabilities[slug][lang];
      save(slug, title + ' | Compass Media', summary,
        heading(title, summary, link(service.slug, name, 'line-link')) +
        details(t('What this covers', 'Qué incluye'), deliverables), 'services');
    }
  }

  for (const client of retiredCases) {
    redirect(root, site, es, 'case-' + client, 'work', t('Visit the portfolio', 'Ver el portafolio'));
  }
  redirect(root, site, es, 'video-food-hospitality', 'studio-ident', t('Watch the studio film', 'Ver el video del estudio'));
  redirect(root, site, es, 'thank-you', 'contact', t('Contact Compass Media', 'Contacta con Compass Media'));

  // These policies are content maintained in the static site. Reapply the
  // shared page shell without nesting their main content on repeated builds.
  for (const slug of ['privacy-policy', 'cookie-policy']) {
    const original = readFileSync(new URL(slug + '.html', root), 'utf8');
    const title = original.match(/<title>(.*?)<\/title>/s)[1];
    const description = original.match(/<meta name="description" content="([^"]*)"/)[1];
    let body = original.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)[1];
    if (slug === 'privacy-policy') {
      body = body.replace(
        'Project inquiries are processed by FormSubmit and delivered to Compass Media by email.',
        'The project inquiry form opens on Compass Media’s main website.'
      ).replace(
        'Las consultas sobre proyectos son procesadas por FormSubmit y enviadas a Compass Media por correo electrónico.',
        'El formulario de consulta se abre en el sitio principal de Compass Media.'
      ).replace('Last updated October 1, 2026', 'Last updated December 4, 2026')
        .replace('Última actualización el 1 de octubre de 2026', 'Última actualización el 4 de diciembre de 2026');
    }
    if (slug === 'cookie-policy' && !body.includes('data-selection-storage')) {
      const note = es
        ? '<section data-selection-storage><h2>Borradores en este dispositivo</h2><p>Las selecciones de proyectos se guardan en el navegador donde se escriben. Puedes descargarlas para compartirlas o borrar los datos del sitio para eliminarlas de este dispositivo.</p></section>'
        : '<section data-selection-storage><h2>Drafts on this device</h2><p>Portfolio selections are stored in the browser where you enter them. You can download them to share or clear the site’s browser data to remove them from this device.</p></section>';
      body = body.replace(/<section><h2>(Contact|Contacto)<\/h2>/, (match) => note + match)
        .replace('Last updated October 1, 2026', 'Last updated December 4, 2026')
        .replace('Última actualización el 1 de octubre de 2026', 'Última actualización el 4 de diciembre de 2026');
    }
    save(slug, title, description, body, '');
  }
}

export function refreshPreviewSitemap(dist, site) {
  const entries = [];
  for (const es of [false, true]) {
    const dir = new URL(es ? 'es/' : './', dist);
    for (const file of readdirSync(dir).filter((name) => name.endsWith('.html')).sort()) {
      if (file === 'portfolio-selection.html') continue;
      const html = readFileSync(new URL(file, dir), 'utf8');
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      const path = (es ? 'es/' : '') + (file === 'index.html' ? '' : file);
      if (canonical !== new URL(path, site).href || /http-equiv="refresh"/i.test(html)) continue;
      const alternates = Array.from(html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g),
        ([, lang, url]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${url}"/>`);
      entries.push('  <url><loc>' + canonical + '</loc>' + alternates.join('') + '</url>');
    }
  }
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    entries.join('\n') + '\n</urlset>\n';
  writeFileSync(new URL('sitemap.xml', dist), xml);
}
