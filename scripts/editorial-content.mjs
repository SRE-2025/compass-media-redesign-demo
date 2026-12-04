// These are draft briefs. Replace them with the owner's approved client stories.
export const projects = [
  {
    slug: 'study-product-launch', cover: 'direction/product.webp', serviceSlug: 'social-content',
    en: {
      name: 'The listening room', category: 'Product launch', alt: 'Sculptural silver headphones photographed against a deep navy background',
      brief: 'Introduce a pair of headphones to someone scrolling with the sound off.',
      direction: 'Let the materials tell the story first. A narrow beam picks out the brushed aluminum, then falls away at the edge of the soft ear cushion. Save the full silhouette for the reveal.',
      executions: [
        ['Launch film', 'Open on the texture of the ear cushion. Pull back as the first note plays.'],
        ['Product page', 'Pair the full silhouette with close-ups at the points the listener touches.'],
        ['Social clips', 'Use the same reveal in a vertical crop that reads with the sound off.']
      ]
    },
    es: {
      name: 'La sala de escucha', category: 'Lanzamiento de producto', alt: 'Audífonos plateados de formas escultóricas sobre un fondo azul marino',
      brief: 'Presentar unos audífonos a alguien que recorre sus redes con el sonido apagado.',
      direction: 'Los materiales cuentan la historia. Un haz de luz recorre el aluminio cepillado y se pierde en el borde de la almohadilla. La silueta completa se reserva para el final.',
      executions: [
        ['Video de lanzamiento', 'Abrir con la textura de la almohadilla y alejar la cámara al sonar la primera nota.'],
        ['Página de producto', 'Acompañar la silueta completa con detalles de las superficies que la persona toca al usar los audífonos.'],
        ['Videos para redes', 'Adaptar la secuencia al formato vertical para que se entienda incluso en silencio.']
      ]
    }
  },
  {
    slug: 'study-brand-campaign', cover: 'direction/campaign.webp', serviceSlug: 'ads-video',
    feature: {
      image: 'direction/after-hours-placement.webp',
      en: 'After Hours concept poster in an illuminated frame on a station wall',
      es: 'Cartel conceptual de After Hours en un marco iluminado en el muro de una estación'
    },
    en: {
      name: 'After hours', category: 'Integrated campaign', alt: 'A streak of amber light moves through dark urban architecture',
      brief: 'Give a campaign one visual cue people can recognize from a moving train or on a phone.',
      direction: 'An amber light trail cuts across a city block after dark. Keep the architecture still and let that single line carry the movement, even in a photograph.',
      executions: [
        ['Outdoor advertising', 'Run the trail from edge to edge so it reads across the length of a platform poster.'],
        ['Vertical video', 'Follow the light around a corner and reveal the campaign line on the wall.'],
        ['Display ads', 'Draw the trail in a short loop, then hold on the message long enough to read.']
      ]
    },
    es: {
      name: 'Al caer la noche', category: 'Campaña integrada', alt: 'Un trazo de luz ámbar atraviesa la arquitectura de la ciudad de noche',
      brief: 'Crear un rasgo visual que permita reconocer la campaña desde un tren en marcha o en la pantalla de un teléfono.',
      direction: 'Un trazo de luz ámbar atraviesa una calle al anochecer. Los edificios permanecen quietos y esa única línea sugiere movimiento, incluso en una fotografía.',
      executions: [
        ['Publicidad exterior', 'Llevar la luz de borde a borde para que recorra todo el cartel del andén.'],
        ['Video vertical', 'Seguir el trazo al doblar la esquina y revelar el mensaje de campaña sobre el muro.'],
        ['Anuncios digitales', 'Animar la línea en un bucle breve y detener la imagen para dar tiempo a leer el mensaje.']
      ]
    }
  },
  {
    slug: 'study-brand-identity', cover: 'direction/identity.webp', serviceSlug: 'brand-web',
    en: {
      name: 'Fold / Form', category: 'Visual identity', alt: 'Folded ivory and cobalt paper casts sculptural shadows',
      brief: 'Make a brand recognizable from a single fold in a sheet of paper.',
      direction: 'An ivory sheet folds back to reveal cobalt blue. Its diagonal becomes the rule for cropping images, placing type and opening a printed piece.',
      executions: [
        ['Brand guidelines', 'Set one fold angle and a pair of colors a designer can reproduce at any scale.'],
        ['Printed invitation', 'Put the blue on the inside so opening the flap reveals the color.'],
        ['Digital templates', 'Use the same diagonal to frame a photograph or divide a headline from its image.']
      ]
    },
    es: {
      name: 'Pliegue / Forma', category: 'Identidad visual', alt: 'Pliegues de papel marfil y azul cobalto proyectan sombras',
      brief: 'Lograr que un solo pliegue de papel baste para reconocer una marca.',
      direction: 'Un pliegue en una hoja marfil deja ver el azul cobalto del reverso. Esa diagonal guía el recorte de las fotos, la posición del texto y la forma de abrir una pieza impresa.',
      executions: [
        ['Manual de marca', 'Definir un ángulo de pliegue y dos colores que puedan reproducirse a cualquier escala.'],
        ['Invitación impresa', 'Reservar el azul para el interior, de modo que aparezca al levantar la solapa.'],
        ['Plantillas digitales', 'Usar la diagonal para enmarcar una foto o separar el titular de la imagen.']
      ]
    }
  }
];

// Retain the short format lists for views that only need the application names.
for (const project of projects) {
  for (const copy of [project.en, project.es]) {
    copy.applications = copy.executions.map(([format]) => format);
  }
}

export const services = [
  {
    slug: 'social-content',
    en: ['Social & content', 'Give your channels a steady editorial rhythm with a content calendar, original photography, short films, and day-to-day publishing.', ['social-media']],
    es: ['Redes y contenido', 'Dale continuidad a tus redes con un calendario editorial, fotografía original, videos cortos y gestión diaria de publicaciones.', ['social-media']]
  },
  {
    slug: 'brand-web',
    en: ['Brand & websites', 'Launching or refreshing a brand? We shape its visual identity and build a website that makes the offer clear.', ['brand-design', 'graphic-design', 'web-design']],
    es: ['Marca y sitios web', '¿Vas a lanzar o renovar tu marca? Diseñamos su identidad visual y un sitio web que explica con claridad lo que ofreces.', ['brand-design', 'graphic-design', 'web-design']]
  },
  {
    slug: 'ads-video',
    en: ['Campaigns & growth', 'Bring an offer to market with a campaign idea, paid media, and a clear path from the first ad to an inquiry.', ['digital-marketing-strategies', 'advertising-campaigns', 'lead-generation', 'social-messaging-bots', 'healthcare-marketing']],
    es: ['Campañas y crecimiento', 'Presenta tu oferta con una idea de campaña, pauta digital y un recorrido claro desde el primer anuncio hasta el contacto.', ['digital-marketing-strategies', 'advertising-campaigns', 'lead-generation', 'social-messaging-bots', 'healthcare-marketing']]
  }
];

export const serviceNames = {
  'social-media': ['Social media management', 'Gestión de redes sociales'],
  'brand-design': ['Brand design', 'Diseño de marca'],
  'graphic-design': ['Graphic design', 'Diseño gráfico'],
  'web-design': ['Web design', 'Diseño web'],
  'digital-marketing-strategies': ['Digital marketing strategy', 'Estrategia de marketing digital'],
  'advertising-campaigns': ['Advertising campaigns', 'Campañas publicitarias'],
  'lead-generation': ['Lead generation', 'Generación de prospectos'],
  'social-messaging-bots': ['Messaging automation', 'Automatización de mensajes'],
  'healthcare-marketing': ['Healthcare marketing', 'Marketing para el sector salud']
};
