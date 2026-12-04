const address = 'sandra@compassmedia.io';

const messages = {
  en: {
    kicker: 'New business',
    title: 'Tell us about <em>your project.</em>',
    welcome: 'A sketch, a launch date, or a brief in progress is enough to start a conversation.',
    phone: 'Phone', email: 'Email', studio: 'Studio', heading: 'Your project brief',
    label: 'Area of interest (optional)', general: 'General inquiry',
    emailAction: 'Email a project brief', formAction: 'Use the contact form',
    subject: 'Project inquiry', greeting: 'Hi Compass team,',
    fields: ['We’re working on', 'Our audience', 'Our ideal timing'],
    prompts: {
      general: 'Tell us what you’re planning, who it’s for, and when you’d like to launch.',
      'social-content': 'Which channels are you planning for, and what would you like to publish there?',
      'brand-web': 'What should people understand about your brand when they first see your identity or visit your site?',
      'ads-video': 'What are you promoting, who should see it, and what would you like them to do next?'
    },
    firstLine: {
      'social-content': 'The content and channels we have in mind',
      'brand-web': 'What we want our brand or website to communicate',
      'ads-video': 'The offer and the action we want people to take'
    }
  },
  es: {
    kicker: 'Nuevos proyectos',
    title: 'Hablemos de <em>tu proyecto.</em>',
    welcome: 'Un boceto, una fecha de lanzamiento o una idea en desarrollo bastan para empezar la conversación.',
    phone: 'Teléfono', email: 'Correo electrónico', studio: 'Estudio', heading: 'Tu proyecto',
    label: 'Servicio de interés (opcional)', general: 'Consulta general',
    emailAction: 'Enviar la idea por correo', formAction: 'Usar el formulario de contacto',
    subject: 'Consulta de proyecto', greeting: 'Hola, equipo de Compass:',
    fields: ['Estamos preparando', 'Nuestro público', 'Fecha ideal'],
    prompts: {
      general: 'Cuéntanos qué estás preparando, a quién quieres llegar y para cuándo lo necesitas.',
      'social-content': '¿Qué canales tienes en mente y qué te gustaría publicar en ellos?',
      'brand-web': '¿Qué quieres que entienda alguien que ve tu marca o visita tu sitio por primera vez?',
      'ads-video': '¿Qué quieres promocionar, a quién te diriges y qué te gustaría que hiciera esa persona?'
    },
    firstLine: {
      'social-content': 'El contenido y los canales que tenemos en mente',
      'brand-web': 'Lo que queremos comunicar con nuestra marca o nuestro sitio',
      'ads-video': 'La oferta y lo que queremos que haga nuestro público'
    }
  }
};

const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

function draftLink(copy, slug, name) {
  const subject = slug ? copy.subject + ' · ' + name : copy.subject;
  const [general, audience, timing] = copy.fields;
  const prompts = [copy.firstLine[slug] || general, audience, timing];
  const body = copy.greeting + '\r\n\r\n' + prompts.map((line) => line + ': ').join('\r\n\r\n');
  return 'mailto:' + address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}

export function renderInquiry({ es, assets, services }) {
  const language = es ? 'es' : 'en';
  const copy = messages[language];
  const generalLink = draftLink(copy, '', '');
  const choices = [['', copy.general], ...services.map((service) => [service.slug, service[language][0]])];
  const options = choices.map(([slug, name]) => '<option value="' + escape(slug) + '" data-prompt="' +
    escape(copy.prompts[slug] || copy.prompts.general) + '" data-email="' + escape(draftLink(copy, slug, name)) +
    '">' + escape(name) + '</option>').join('');

  return '<section class="wrap inquiry" data-inquiry><div class="inquiry-intro"><p class="eyebrow">' +
    copy.kicker + '</p><h1>' + copy.title + '</h1><p class="lead">' + copy.welcome + '</p>' +
    '<dl class="inquiry-details"><div><dt>' + copy.email + '</dt><dd><a href="mailto:' + address + '">' + address +
    '</a></dd></div><div><dt>' + copy.phone + '</dt><dd><a href="tel:+15129004053">512-900-4053</a></dd></div>' +
    '<div><dt>' + copy.studio + '</dt><dd>Austin, Texas</dd></div></dl></div>' +
    '<div class="inquiry-panel"><h2>' + copy.heading + '</h2><div class="inquiry-field" hidden>' +
    '<label for="project-service">' + copy.label + '</label><select id="project-service" aria-describedby="brief-prompt">' +
    options + '</select></div><p id="brief-prompt" class="inquiry-prompt" aria-live="polite">' + copy.prompts.general + '</p>' +
    '<div class="inquiry-actions"><a class="button" data-brief-email href="' + escape(generalLink) + '">' + copy.emailAction +
    '</a><a class="line-link" href="https://compassmedia.io/' + (es ? 'es' : 'en_us') + '/contact/">' + copy.formAction +
    '</a></div></div></section><script defer src="' + escape(assets) + 'inquiry.js?v=1"></script>';
}
