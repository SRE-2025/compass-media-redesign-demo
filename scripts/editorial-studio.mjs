const studio = {
  en: {
    heading: 'The Austin studio',
    intro: 'Compass Media began in Austin in 2017. Our team includes co-founder Nancy Huerta and Sandra Terrazas, whose background is in content strategy and direct-response marketing.',
    subheading: 'Before the camera rolls',
    lead: 'We start with the audience, the budget, and what someone should do after they see the work. A film that introduces a product calls for a different shot list than an interview that helps a customer make a decision.',
    detail: 'On a paid campaign, we plan the creative alongside the ad placement and landing page. If the film asks someone to book a consultation, the page they reach should make that next step easy.',
    alt: 'A producer with a printed script beside a camera operator with a gimbal',
    caption: 'On set with Compass Media',
    contact: 'Talk with the studio'
  },
  es: {
    heading: 'El estudio en Austin',
    intro: 'Compass Media nació en Austin en 2017. En el equipo están Nancy Huerta, cofundadora, y Sandra Terrazas, con experiencia en estrategia de contenido y marketing de respuesta directa.',
    subheading: 'Antes de grabar',
    lead: 'Empezamos por definir el público, el presupuesto y qué queremos que haga quien vea la pieza. Un video de presentación de producto necesita tomas distintas a las de una entrevista que ayuda a un cliente a decidirse.',
    detail: 'En una campaña de pago, planificamos las piezas junto con el espacio publicitario y la página de destino. Si el video invita a reservar una consulta, esa opción debe ser fácil de encontrar al llegar.',
    alt: 'Una persona del equipo de producción con un guion impreso junto a quien maneja una cámara con estabilizador',
    caption: 'En rodaje con Compass Media',
    contact: 'Habla con el estudio'
  }
};

export function renderStudio({ es, assets }) {
  const copy = studio[es ? 'es' : 'en'];
  return `<header class="wrap interior-head"><h1>${copy.heading}</h1><p class="lead">${copy.intro}</p></header>
    <section class="wrap about-layout"><figure class="about-crew">
      <img src="${assets}compass-script-gimbal.webp" alt="${copy.alt}" decoding="async" fetchpriority="high"><figcaption>${copy.caption}</figcaption>
    </figure><div><h2>${copy.subheading}</h2><p class="lead">${copy.lead}</p><p class="about-detail">${copy.detail}</p><a class="line-link" href="contact.html">${copy.contact}</a></div></section>`;
}

export function renderServiceQuote({ es }) {
  const quote = es ? 'Compass Media fue fundamental en la creación integral de nuestra marca.' : 'Compass Media was instrumental in the comprehensive creation of our brand.';
  const source = es ? 'https://compassmedia.io/es/' : 'https://compassmedia.io/en_us/';
  return `<figure class="wrap service-quote"><blockquote cite="${source}"><p>“${quote}”</p></blockquote><figcaption>Gladys Zambrano <a class="line-link" href="${source}">${es ? 'Leer el testimonio completo' : 'Read the full testimonial'}</a></figcaption></figure>`;
}
