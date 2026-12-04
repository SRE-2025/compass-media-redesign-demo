import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { services, serviceNames } from './editorial-content.mjs';

// Keep bookmarks from earlier drafts usable while Compass chooses its portfolio.
const retiredCases = [
  'apex', 'bon-balm', 'buenos-aires', 'colvital', 'dentprax', 'elite-foot',
  'farandula', 'grupo-smile', 'kakao', 'le-gourmet', 'milk-tea'
];

// Each link points to the specific artifact discussed in the service copy.
const serviceStudies = {
  'social-content': {
    page: 'concept-time',
    en: ['Planning a shoot', 'When the lights go down at an Austin show, the crew still has a shift ahead. We imagined a TIME photo essay about the hours most concertgoers miss.', 'Explore the TIME photo essay proposal'],
    es: ['Cómo preparar un rodaje', 'Cuando se apagan las luces de un concierto en Austin, al equipo aún le queda trabajo. Imaginamos para TIME un ensayo fotográfico sobre esas horas que el público rara vez ve.', 'Ver la propuesta fotográfica para TIME']
  },
  'social-media': {
    page: 'concept-amazon',
    en: ['From the shoot to the feed', 'A guitar string breaks before rehearsal. Our Amazon concept turns that moment into a three-shot script, down to the sound of packing tape peeling.', 'Read the Amazon shooting script'],
    es: ['Del rodaje a las redes', 'Se rompe una cuerda antes del ensayo. En nuestro concepto para Amazon, ese momento da pie a un guion de tres tomas, hasta con el sonido de la cinta al despegarse.', 'Leer el guion de rodaje para Amazon']
  },
  'brand-web': {
    page: 'concept-gucci',
    en: ['Identity, graphics and web', 'For an imagined Gucci boutique invitation, we paired the grain of a leather handle with cream stationery. The online version lets the guest open the card.', 'Open the Gucci invitation'],
    es: ['Identidad, diseño gráfico y web', 'Para una invitación imaginaria a la boutique Gucci, combinamos la textura de un asa de piel con papel color marfil. En la versión digital puedes abrir la tarjeta.', 'Abrir la invitación para Gucci']
  },
  'brand-design': {
    page: 'concept-gucci',
    en: ['What defines the identity', 'How should an invitation feel before anyone reads it? Our Gucci study sets the tone with the texture of the leather, the color of the paper and the space around the words.', 'See the art direction for Gucci'],
    es: ['Qué define la identidad', '¿Qué debería transmitir una invitación antes de leerla? En nuestro estudio para Gucci, el tono lo marcan la textura de la piel, el color del papel y el espacio alrededor de las palabras.', 'Ver la dirección de arte para Gucci']
  },
  'graphic-design': {
    page: 'concept-whole-foods',
    en: ['From artwork to final files', 'A shopper might discover a recipe beside the tomatoes and cook from it later. We gave the ingredients and the method distinct places on one Whole Foods Market recipe card.', 'Read the Whole Foods Market recipe card'],
    es: ['Del diseño al archivo final', 'Una receta puede llamar la atención junto a los tomates y acabar en la cocina esa tarde. En nuestra tarjeta para Whole Foods Market, los ingredientes y los pasos tienen cada uno su espacio.', 'Leer la tarjeta de recetas para Whole Foods Market']
  },
  'web-design': {
    page: 'concept-torchys',
    en: ['Designing the visit', 'On our sample menu for Torchy’s Tacos, a guest can go straight to breakfast tacos or open the chicken selection to see what’s inside. Try it as you would in line.', 'Browse the Torchy’s sample menu'],
    es: ['Cómo se recorre tu sitio', 'En nuestro menú de muestra para Torchy’s Tacos, puedes ir directo a los tacos de desayuno o abrir la sección de pollo para ver los ingredientes. Pruébalo como si estuvieras en la fila.', 'Explorar el menú de muestra para Torchy’s']
  },
  'ads-video': {
    page: 'concept-mcdonalds',
    en: ['From campaign idea to inquiry', 'Our McDonald’s breakfast concept starts with a drive-through coffee meant for the person in the passenger seat. That detail gives the campaign its subject.', 'Explore the McDonald’s breakfast concept'],
    es: ['De la campaña a la consulta', 'En nuestro concepto de desayuno para McDonald’s, alguien pasa por un café para quien viaja en el asiento de al lado. Ese pequeño gesto le da un tema a la campaña.', 'Ver el concepto de desayuno para McDonald’s']
  },
  'digital-marketing-strategies': {
    page: 'concept-whole-foods',
    en: ['Before choosing channels', 'Where would a recipe change someone’s dinner plans? We set our Whole Foods Market concept in the produce aisle, while the shopper is still choosing what to buy.', 'See the in-store Whole Foods Market concept'],
    es: ['Antes de elegir los canales', '¿Dónde podría una receta cambiar lo que alguien prepara para cenar? Situamos nuestro concepto para Whole Foods Market en la sección de verduras, mientras la persona aún decide qué comprar.', 'Ver el concepto en tienda para Whole Foods Market']
  },
  'advertising-campaigns': {
    page: 'concept-amazon',
    en: ['Making the ad', 'In our Amazon script the box is only on screen for a moment. The story belongs to the band that needs a spare string before rehearsal. Read what each shot has to do.', 'See the three shots in the Amazon ad concept'],
    es: ['Cómo se construye el anuncio', 'En nuestro guion para Amazon, la caja aparece solo un momento. La historia es de la banda que necesita una cuerda antes del ensayo. Cada toma tiene una función.', 'Ver las tres tomas del concepto para Amazon']
  },
  'lead-generation': {
    page: 'concept-gucci',
    en: ['From interest to conversation', 'Before asking someone to book, give them a reason to visit. Our sample Gucci invitation describes the experience of trying on a bag before it mentions the appointment.', 'Read the invitation to the Gucci boutique'],
    es: ['Del interés a la conversación', 'Antes de pedirle a alguien que reserve, dale una razón para ir. Nuestra invitación de muestra para Gucci describe cómo se siente probarse un bolso antes de mencionar la cita.', 'Leer la invitación a la boutique Gucci']
  },
  'social-messaging-bots': {
    page: 'concept-torchys',
    en: ['Writing the first reply', 'Choosing from a few familiar options is easier than typing out a long question. Open our Torchy’s menu to see how one selection reveals the relevant ingredients. The same choice can shape a first automated reply.', 'Try the choices in the Torchy’s menu'],
    es: ['Cómo escribir la primera respuesta', 'Elegir entre unas pocas opciones conocidas es más fácil que escribir una pregunta larga. En nuestro menú para Torchy’s, basta elegir una categoría para ver qué lleva cada taco. Esa decisión también sirve para diseñar una primera respuesta automática.', 'Probar las opciones del menú para Torchy’s']
  },
  'healthcare-marketing': {
    page: 'concept-whole-foods',
    en: ['Before a patient books', 'For a patient preparing for a visit, a checklist should be easy to scan. Our food retail concept shows the layout principle in another setting. You can check off each item before moving to the instructions.', 'Try the checklist in the Whole Foods Market concept'],
    es: ['Antes de que el paciente pida cita', 'Para quien prepara una visita médica, una lista debe ser fácil de repasar. Nuestro concepto para una tienda de alimentos muestra ese criterio en otro contexto. Puedes marcar cada elemento antes de pasar a las instrucciones.', 'Probar la lista del concepto para Whole Foods Market']
  }
};

const capabilities = {
  'social-media': {
    en: ['Plan the next shoot, decide what to publish from it and see which posts earn a second look.', [
      ['Editorial direction', 'Define the role of each channel, the voice of the brand, and a calendar your team can plan around.'],
      ['Photography and short films', 'Plan and produce original stills and video, with edits made for the way each platform is watched.'],
      ['Publishing and reporting', 'Manage the publishing schedule, respond to the community, and use audience response to guide the next round.']
    ]],
    es: ['Planificamos el próximo rodaje, elegimos las piezas que se van a publicar y revisamos cuáles despiertan interés.', [
      ['Dirección editorial', 'Definimos la función de cada canal, la voz de la marca y un calendario que ayude a tu equipo a planificar.'],
      ['Fotografía y video corto', 'Planificamos y producimos fotos y videos originales, con ediciones pensadas para cada plataforma.'],
      ['Publicación y análisis', 'Coordinamos el calendario, atendemos a la comunidad y usamos la respuesta del público para orientar las siguientes piezas.']
    ]]
  },
  'brand-design': {
    en: ['Give the people designing your packaging, website and next campaign the same starting point.', [
      ['Positioning', 'Agree on the audience, promise, and point of difference before the first visual exploration.'],
      ['Visual identity', 'Develop logo variations, color, typography, and art direction as a complete family.'],
      ['Brand guidelines', 'Put the essentials in a practical guide with examples for the people using it every day.']
    ]],
    es: ['Quienes diseñan tu empaque, tu sitio y tu próxima campaña necesitan partir de una misma identidad.', [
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
      ['Structure and design', 'Decide what belongs on the page, what the visitor can open for more detail, and where the next action belongs on a phone.'],
      ['Launch support', 'Prepare content, test the experience on different screens, and hand over the materials your team needs.']
    ]],
    es: ['Ayudamos a quienes visitan tu sitio a encontrar respuestas y dar el siguiente paso.', [
      ['Estrategia web', 'Identificamos públicos y prioridades y trazamos las rutas entre la primera visita y una consulta.'],
      ['Estructura y diseño', 'Decidimos qué se ve de entrada, qué se puede abrir para leer más y dónde conviene colocar la siguiente acción en un teléfono.'],
      ['Apoyo al lanzamiento', 'Preparamos el contenido, revisamos la experiencia en distintas pantallas y entregamos los materiales a tu equipo.']
    ]]
  },
  'digital-marketing-strategies': {
    en: ['Decide where to invest and what success should look like before a campaign goes live.', [
      ['Audience and message', 'Identify whom the campaign needs to reach and what will matter to them.'],
      ['Channel plan', 'Give each channel a clear job and build a content calendar around the launch.'],
      ['Measurement', 'Choose a measure that fits the brief, such as completed inquiries or appointments, and agree when to review it.']
    ]],
    es: ['Definimos dónde invertir y cómo evaluar el éxito antes de lanzar una campaña.', [
      ['Público y mensaje', 'Identificamos a quién debe llegar la campaña y qué le importa a ese público.'],
      ['Plan de canales', 'Asignamos una función a cada canal y organizamos el calendario de contenidos en torno al lanzamiento.'],
      ['Medición', 'Elegimos un indicador acorde con el proyecto, como consultas recibidas o citas reservadas, y acordamos cuándo revisarlo.']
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
    en: ['When someone is ready to ask about a service, help them reach the person who can answer.', [
      ['Offer and audience', 'Define the offer and identify the people most likely to value it.'],
      ['Landing experience', 'Carry the message through the campaign, landing page, and inquiry form.'],
      ['Handoff and reporting', 'Route inquiries to the right team and review the quality of the conversations they generate.']
    ]],
    es: ['Cuando alguien quiere preguntar por un servicio, le facilitamos el contacto con la persona que puede responder.', [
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
    en: ['Help patients find the right service, understand what to bring and see how to request a visit.', [
      ['Practice communication', 'Clarify specialties and services in language patients and families can use.'],
      ['Educational content', 'Develop useful material with a review process that involves the practice.'],
      ['Patient experience', 'Connect local discovery, website information, and the steps toward an appointment.']
    ]],
    es: ['Ayudamos a los pacientes a encontrar el servicio adecuado, saber qué llevar y pedir una cita.', [
      ['Comunicación del consultorio', 'Explicamos especialidades y servicios en un lenguaje claro para pacientes y familias.'],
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

  function details(slug, rows) {
    const study = serviceStudies[slug];
    const [title, context, action] = study[lang];
    const list = rows.map(([label, text]) =>
      '<article><h3>' + label + '</h3><p>' + text + '</p></article>'
    ).join('');

    return '<section class="wrap split-section service-detail-layout"><h2>' + title + '</h2>' +
      '<div class="service-list">' + list + '</div>' +
      '<aside class="service-example" aria-labelledby="related-concept"><h3 id="related-concept">' +
      t('Independent concept', 'Concepto independiente') + '</h3><p>' + context + '</p>' +
      link(study.page, action, 'line-link') + '</aside></section>';
  }

  for (const service of services) {
    const [name, description, slugs] = service[lang];
    const rows = slugs.map((slug) => [link(slug, serviceNames[slug][es ? 1 : 0]), capabilities[slug][lang][0]]);
    if (service.slug === 'social-content') {
      rows.push([
        t('Shot list', 'Lista de tomas'),
        t('Before the shoot, decide which moments need a still, which need sound and which will open a reel.',
          'Antes del rodaje, elegimos qué momentos piden una foto, cuáles necesitan sonido y con cuál conviene abrir un reel.')
      ], [
        t('The next edit', 'La siguiente edición'),
        t('Review the cut in the format people will actually see. Check the opening frame, the captions and where the story lands.',
          'Revisamos la pieza en el formato en que se verá. Comprobamos el primer fotograma, los subtítulos y el cierre de la historia.')
      ]);
    }
    save(service.slug, name + ' | Compass Media', description,
      heading(name, description, back) + details(service.slug, rows), 'services');

    for (const slug of slugs) {
      const title = serviceNames[slug][es ? 1 : 0];
      const [summary, deliverables] = capabilities[slug][lang];
      save(slug, title + ' | Compass Media', summary,
        heading(title, summary, link(service.slug, name, 'line-link')) +
        details(slug, deliverables), 'services');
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
