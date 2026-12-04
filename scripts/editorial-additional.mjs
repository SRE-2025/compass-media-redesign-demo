export const additionalConcepts = [
  {
    slug: 'concept-time', brand: 'TIME', image: null,
    source: 'https://www.austintexas.gov/economic-development/programs/economic-and-cultural-district-development',
    en: {
      title: 'After the encore', category: 'Publishing · Photo essay proposal',
      teaser: 'The last chord is usually where a concert story ends. This proposed Austin photo essay would start there, with the crew taking the room apart.',
      alt: 'A violet editorial cover with oversized cream lettering and a stage-door label.',
      connection: 'Austin’s Red River Cultural District stretches across eleven downtown blocks. We chose its live music venues as the setting for a story about the people who put a stage back together for tomorrow.',
      sourceLabel: 'The city’s Red River Cultural District profile'
    },
    es: {
      title: 'Después del bis', category: 'Edición · Propuesta de fotoensayo',
      teaser: 'El relato de un concierto suele acabar con el último acorde. Este fotoensayo propuesto para Austin empezaría ahí, junto al equipo que desmonta el escenario.',
      alt: 'Portada editorial violeta con letras grandes en color crema y una etiqueta de acceso al escenario.',
      connection: 'El Distrito Cultural de Red River se extiende a lo largo de once cuadras del centro de Austin. Sus salas de conciertos son el escenario que elegimos para contar cómo se prepara un escenario para la noche siguiente.',
      sourceLabel: 'El distrito de Red River según la Ciudad de Austin'
    }
  },
  {
    slug: 'concept-mcdonalds', brand: 'McDonald’s', image: null,
    source: 'https://www.mcdonalds.com/us/en-us/location/TX/AUSTIN/4501-E-BEN-WHITE-BLVD/15170.html',
    en: {
      title: 'Coffee for the passenger seat', category: 'Restaurant · Packaging & copy',
      teaser: 'A two-coffee order on Ben White Boulevard gave us a breakfast brief. Two paper sleeves do the talking on the way to work.',
      alt: 'Two overlapping paper coffee sleeves on a yellow field, one marked Mine and one Yours.',
      connection: 'The McDonald’s on East Ben White Boulevard has a drive-through. We imagined a pair of sleeves for an ordinary order at that window, one for the driver and one for the person they pick up.',
      sourceLabel: 'McDonald’s on East Ben White Boulevard'
    },
    es: {
      title: 'Un café para el copiloto', category: 'Restauración · Empaque y redacción',
      teaser: 'Un pedido de dos cafés en Ben White Boulevard inspiró esta idea de desayuno. Camino al trabajo, las fundas de cartón hablan por quienes van en el auto.',
      alt: 'Dos fundas de café superpuestas sobre un fondo amarillo, una marcada Mío y la otra Tuyo.',
      connection: 'El McDonald’s de East Ben White Boulevard tiene servicio desde el auto. Imaginamos dos fundas para un pedido cotidiano en esa ventanilla. Una para quien conduce y otra para quien se sube en la siguiente parada.',
      sourceLabel: 'McDonald’s en East Ben White Boulevard'
    }
  }
];

function coverArt(concept, es) {
  if (concept.slug === 'concept-time') {
    return `<div class="ax-cover ax-encore" aria-hidden="true">
      <div class="ax-cover-plate"><span>Red River</span><span>Austin, TX</span></div>
      <div class="ax-encore-type"><span>${es ? 'Después' : 'After the'}</span><i>${es ? 'del bis.' : 'encore.'}</i></div>
      <span class="ax-tape">${es ? 'Acceso al escenario' : 'Stage door'}</span>
    </div>`;
  }
  return `<div class="ax-cover ax-coffee" aria-hidden="true">
    <div class="ax-sleeve ax-mine"><span>${es ? 'Café de la mañana' : 'Morning coffee'}</span><b>${es ? 'Mío.' : 'Mine.'}</b></div>
    <div class="ax-sleeve ax-yours"><span>${es ? 'Café de la mañana' : 'Morning coffee'}</span><b>${es ? 'Tuyo.' : 'Yours.'}</b></div>
  </div>`;
}

export function renderAdditionalCover({ concept, es }) {
  return coverArt(concept, es);
}

function fieldBook(es) {
  const cues = es ? [
    ['Al filo del escenario', 'Esperar a que se enciendan las luces de sala. Seguir a la primera persona que sale a enrollar un cable.', '¿Qué haces primero cuando termina la música?'],
    ['En la puerta de carga', 'Fotografiar lo que cambia de manos en la puerta. Registrar en la libreta dónde va cada estuche.', '¿Cuál de estos estuches reconoces sin mirar la etiqueta?'],
    ['Antes de cerrar', 'Volver al mismo punto de la primera toma cuando el escenario esté vacío.', '¿Qué dejas listo para quien abre mañana?']
  ] : [
    ['At the lip of the stage', 'Wait for the house lights. Follow the first crew member who steps out to coil a cable.', 'What do you reach for first when the music ends?'],
    ['At the loading door', 'Photograph what changes hands at the door. Note where each case is headed.', 'Which case would you know without reading the label?'],
    ['Before lockup', 'Return to the position of the opening frame once the stage is bare.', 'What do you leave ready for the person who opens tomorrow?']
  ];
  return `<div class="ax-manuscript"><h2>${es ? 'La libreta de campo' : 'The field notebook'}</h2>
    <p>${es ? 'Tres tomas y una pregunta para la persona que aparezca en cada una. El primer retrato abriría la pieza impresa. Los otros dos marcarían el ritmo de la secuencia digital.' : 'Three frames and a question for the person in each one. The first portrait would open the print spread. The other two would set the pace of the digital sequence.'}</p>
    <div class="ax-cues">${cues.map(([heading, shot, question],index) => `<details name="encore-frames"${index===0 ? ' open' : ''}><summary>${heading}</summary><div><p>${shot}</p><p class="ax-question">${question}</p></div></details>`).join('')}</div>
  </div>`;
}

function sleeveCopy(es) {
  const copy = es ? {
    title: 'Dos vasos para llevar', text: 'En la fila, las palabras grandes sirven para distinguir los dos cafés. Al girar el vaso, aparece un mensaje para la otra persona.',
    people: 'Elige una funda', mine: 'Para quien conduce', yours: 'Para el copiloto',
    line1: 'La próxima canción la eliges tú.', line2: 'Me acordé de cómo lo tomas.', first: 'Mío.', second: 'Tuyo.'
  } : {
    title: 'Two cups to go', text: 'At the window, the large type tells the two orders apart. Turn the cup and the sleeve has something to say to the person holding it.',
    people: 'Choose a sleeve', mine: 'For the driver', yours: 'For the passenger',
    line1: 'You can pick the next song.', line2: 'I remembered how you take it.', first: 'Mine.', second: 'Yours.'
  };
  return `<div class="ax-manuscript"><h2>${copy.title}</h2><p>${copy.text}</p>
    <fieldset class="ax-samples"><legend>${copy.people}</legend>
      <input type="radio" name="cup-sample" id="cup-driver" checked><label for="cup-driver">${copy.mine}</label>
      <input type="radio" name="cup-sample" id="cup-passenger"><label for="cup-passenger">${copy.yours}</label>
      <div class="ax-print ax-driver-print"><strong>${copy.first}</strong><p>${copy.line1}</p></div>
      <div class="ax-print ax-passenger-print"><strong>${copy.second}</strong><p>${copy.line2}</p></div>
    </fieldset></div>`;
}

export function renderAdditional({ concept, es }) {
  const copy = concept[es ? 'es' : 'en'];
  const ownership = es ? `Concepto independiente preparado para este portafolio de muestra, sin encargo de ${concept.brand}.` :
    `Independent concept for this portfolio preview. ${concept.brand} did not commission this work.`;
  return `<article class="cx-dossier"><header class="cx-intro"><a class="cx-back" href="work.html">${es ? 'Portafolio' : 'Portfolio'}</a>
    <div class="cx-intro-grid"><div><p class="cx-brand">${concept.brand}</p><h1>${copy.title}</h1></div>
    <div class="cx-deck"><p class="cx-small">${copy.category}</p><p>${copy.teaser}</p><p class="cx-ownership">${ownership}</p></div></div></header>
    <div class="ax-dossier"><figure role="img" aria-label="${copy.alt}">${coverArt(concept, es)}</figure>
    ${concept.slug === 'concept-time' ? fieldBook(es) : sleeveCopy(es)}</div>
    <aside class="cx-local"><h2>${es ? 'El vínculo con Austin' : 'The Austin connection'}</h2><div><p>${copy.connection}</p>
    <a href="${concept.source}">${copy.sourceLabel}</a></div></aside></article>`;
}
