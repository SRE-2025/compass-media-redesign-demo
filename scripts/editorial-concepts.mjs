export const concepts = [
  {
    slug: 'concept-gucci', brand: 'Gucci', image: 'concept-gucci.webp',
    source: 'https://www.gucci.com/us/en/store/gucci-austin-domain',
    en: {
      title: 'The fitting hour', category: 'Fashion · Retail invitation',
      teaser: 'An oxblood leather handle, a slip of cream paper and a quiet invitation to the boutique.',
      alt: 'Oxblood leather bag handle on pale limestone.',
      connection: 'Gucci’s boutique at The Domain in Austin offers appointments and carries leather goods. We imagined the invitation a guest might keep afterward.',
      sourceLabel: 'Gucci at The Domain',
    },
    es: {
      title: 'La hora de la prueba', category: 'Moda · Invitación de boutique',
      teaser: 'Un asa de piel color vino, una tarjeta de papel marfil y una invitación para visitar la boutique.',
      alt: 'Asa de bolso de piel color vino sobre piedra caliza clara.',
      connection: 'La boutique Gucci de The Domain, en Austin, ofrece citas y artículos de piel. Imaginamos una invitación que dieran ganas de guardar después de la visita.',
      sourceLabel: 'Gucci en The Domain',
    },
  },
  {
    slug: 'concept-amazon', brand: 'Amazon', image: 'concept-amazon.webp',
    source: 'https://press.aboutamazon.com/2021/12/amazon-announces-plans-to-create-2-000-new-jobs-at-austin-tech-hub',
    en: {
      title: 'After the doorstep', category: 'Retail · Social film',
      teaser: 'A guitar string breaks before rehearsal. A fifteen-second film follows the replacement from the box to the first chord.',
      alt: 'A coiled silver guitar string in an open kraft shipping box on a cobalt backdrop.',
      connection: 'Amazon has a technology hub in Austin. We set the film in a garage rehearsal, where a musician with a spare string can save the afternoon.',
      sourceLabel: 'Amazon’s Austin tech hub',
    },
    es: {
      title: 'Al otro lado de la puerta', category: 'Comercio · Video para redes',
      teaser: 'Se rompe una cuerda antes del ensayo. En quince segundos seguimos el repuesto desde la caja hasta el primer acorde.',
      alt: 'Una cuerda de guitarra plateada y enrollada en una caja de cartón abierta sobre un fondo azul cobalto.',
      connection: 'Amazon tiene un centro tecnológico en Austin. Para este guion, imaginamos un ensayo en un garaje donde basta una cuerda de repuesto para salvar la tarde.',
      sourceLabel: 'El centro tecnológico de Amazon en Austin',
    },
  },
  {
    slug: 'concept-whole-foods', brand: 'Whole Foods Market', image: 'concept-whole-foods.webp',
    source: 'https://www.wholefoodsmarket.com/company-info/newsroom/fast-facts',
    en: {
      title: 'Bring the market home', category: 'Food · In-store editorial',
      teaser: 'A recipe card for the produce aisle, built around one ripe tomato and the toast waiting at home.',
      alt: 'Sliced heirloom tomatoes arranged on a steel tray.',
      connection: 'Whole Foods Market opened its first store in Austin in 1980. We imagined a card a shopper could pick up beside the tomatoes and use in the kitchen that afternoon.',
      sourceLabel: 'Whole Foods Market’s Austin roots',
    },
    es: {
      title: 'Del mercado a la mesa', category: 'Alimentación · Diseño editorial',
      teaser: 'Una tarjeta de recetas para la sección de verduras. Basta un tomate maduro y un par de rebanadas de pan.',
      alt: 'Tomates de variedades tradicionales cortados sobre una bandeja de acero.',
      connection: 'Whole Foods Market abrió su primera tienda en Austin en 1980. Imaginamos una tarjeta que alguien pudiera recoger junto a los tomates y usar esa misma tarde en casa.',
      sourceLabel: 'Los orígenes de Whole Foods Market en Austin',
    },
  },
  {
    slug: 'concept-torchys', brand: 'Torchy’s Tacos', image: null,
    source: 'https://torchystacos.com/about-us',
    en: {
      title: 'Meet me at the window', category: 'Restaurant · Menu design',
      teaser: 'A menu you can read from the back of the line, with a closer look at what goes inside each taco.',
      alt: 'A red and cream menu featuring Migas, Trailer Park and Brushfire tacos.',
      connection: 'Torchy’s started in an Austin food trailer in 2006. That walk-up window and dishes from its South Congress menu gave this design its shape.',
      sourceLabel: 'Torchy’s Austin origin story',
    },
    es: {
      title: 'Nos vemos en la ventanilla', category: 'Restauración · Diseño de menú',
      teaser: 'Un menú que se lee desde el final de la fila. Abre cada sección para ver qué lleva cada taco.',
      alt: 'Un menú en rojo y crema con los tacos Migas, Trailer Park y Brushfire.',
      connection: 'Torchy’s empezó en un remolque de comida en Austin en 2006. La ventanilla del remolque y los tacos de su menú de South Congress inspiraron este diseño.',
      sourceLabel: 'Los orígenes de Torchy’s en Austin',
    },
  },
];

function escape(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function image(concept, copy, assets) {
  return `<img src="${escape(assets + concept.image)}" alt="${escape(copy.alt)}" decoding="async">`;
}

function gucci(concept, copy, es, assets) {
  return `<section class="cx-gucci" aria-labelledby="gucci-invite">
    <div class="cx-gucci-photo">${image(concept, copy, assets)}</div>
    <div class="cx-stationery">
      <div class="cx-invite">
        <p class="cx-small">${es ? 'Una invitación privada' : 'A private invitation'}</p>
        <h2 id="gucci-invite">${es ? 'Un momento para ti.' : 'A moment of your own.'}</h2>
        <p class="cx-invite-address">The Domain<br>Austin, Texas</p>
        <details class="cx-invite-details">
          <summary><span>${es ? 'Abrir la invitación' : 'Open the invitation'}</span><span>${es ? 'Cerrar la invitación' : 'Close the invitation'}</span></summary>
          <div>
            <p>${es ? 'Pasa la mano por la piel. Siente el peso del asa. Mírate un instante en el espejo. La tarde es tuya.' : 'Follow the grain of the leather. Feel the weight of the handle. Take a turn at the mirror. The afternoon is yours.'}</p>
            <p class="cx-small">${es ? 'Con cita previa' : 'By appointment'}</p>
          </div>
        </details>
      </div>
    </div>
  </section>`;
}

const shots = {
  en: [
    ['00–04', 'The break', 'An empty tuning peg. A hand lays the guitar across two knees.', 'A snapped string rattles against the wood.'],
    ['04–09', 'The fix', 'Two hands open a box. A silver string uncoils, then winds tight.', 'Packing tape peels. A tuning key squeaks.'],
    ['09–15', 'The downbeat', 'Cut wide. The drummer counts in and the whole garage leans into the chord.', 'Four stick taps, then the band.'],
  ],
  es: [
    ['00–04', 'La rotura', 'Una clavija vacía. Alguien acomoda la guitarra sobre las rodillas.', 'La cuerda rota vibra contra la madera.'],
    ['04–09', 'El arreglo', 'Dos manos abren una caja. Una cuerda plateada se desenrosca y se tensa en la clavija.', 'Se despega la cinta. Cruje la clavija.'],
    ['09–15', 'El primer acorde', 'Plano general. La batería da la entrada y el garaje se llena de música.', 'Cuatro golpes de baqueta y entra la banda.'],
  ],
};

function amazon(concept, copy, es, assets) {
  const frames = shots[es ? 'es' : 'en'];
  return `<section class="cx-amazon" aria-labelledby="amazon-film">
    <figure class="cx-film-image">${image(concept, copy, assets)}<figcaption>${es ? 'Fotograma de referencia' : 'Art direction still'}</figcaption></figure>
    <div class="cx-film-book">
      <div class="cx-script-head"><h2 id="amazon-film">${es ? 'La cuerda de repuesto' : 'The spare string'}</h2><p>${es ? 'Guion de rodaje' : 'Shooting script'}<br>15 ${es ? 'segundos' : 'seconds'}</p></div>
      <ol class="cx-shots">${frames.map(([time, title, action, sound]) => `<li><span class="cx-time">${time} s</span><h3>${title}</h3><p>${action}</p><p class="cx-sound"><strong>${es ? 'Sonido' : 'Sound'}</strong> ${sound}</p></li>`).join('')}</ol>
    </div>
  </section>`;
}

const recipe = {
  en: {
    title: 'Tomato toast with torn basil', yield: 'Serves two', time: '10 minutes', label: 'Ingredients',
    ingredients: ['1 large ripe heirloom tomato', '2 thick slices of sourdough', '1 small garlic clove', '1 tablespoon olive oil', '6 basil leaves and flaky salt'],
    method: ['Cut the tomato into thick slices. Salt lightly and let the juices collect while the bread toasts.', 'Toast the bread until crisp at the edges. Cut the garlic clove in half and rub the cut side across the warm toast.', 'Add the tomato, spoon its juices over the bread and finish with olive oil and torn basil. Eat at the counter.'],
  },
  es: {
    title: 'Tostadas de tomate y albahaca', yield: 'Para dos', time: '10 minutos', label: 'Ingredientes',
    ingredients: ['1 tomate grande y maduro', '2 rebanadas gruesas de pan de masa madre', '1 diente de ajo pequeño', '1 cucharada de aceite de oliva', '6 hojas de albahaca y sal en escamas'],
    method: ['Corta el tomate en rodajas gruesas. Ponle un poco de sal y deja que suelte su jugo mientras tuestas el pan.', 'Tuesta el pan hasta que los bordes queden crujientes. Parte el ajo por la mitad y frota el lado cortado sobre el pan caliente.', 'Añade el tomate y su jugo. Termina con aceite de oliva y las hojas de albahaca partidas a mano. Sírvelo enseguida.'],
  },
};

function wholeFoods(concept, copy, es, assets) {
  const card = recipe[es ? 'es' : 'en'];
  return `<section class="cx-market" aria-labelledby="market-recipe">
    <div class="cx-market-image">${image(concept, copy, assets)}</div>
    <div class="cx-recipe">
      <p class="cx-small">${es ? 'Tarjeta de cocina' : 'Kitchen card'}</p><h2 id="market-recipe">${card.title}</h2>
      <p class="cx-recipe-meta"><span>${card.yield}</span><span>${card.time}</span></p>
      <fieldset><legend>${card.label}</legend>${card.ingredients.map(item => `<label><input type="checkbox"><span>${item}</span></label>`).join('')}</fieldset>
      <details class="cx-method"><summary>${es ? 'Preparación' : 'Method'}</summary><ol>${card.method.map(step => `<li>${step}</li>`).join('')}</ol></details>
    </div>
  </section>`;
}

const tacos = [
  {en: 'Breakfast tacos', es: 'Tacos de desayuno', items: [
    ['Migas', 'Eggs, crisp tortilla strips, green chiles and avocado.', 'Huevo, tiras crujientes de tortilla, chile verde y aguacate.'],
    ['Wrangler', 'Eggs, smoked brisket and crisp potatoes with salsa verde.', 'Huevo, brisket ahumado y papas crujientes con salsa verde.'],
  ]},
  {en: 'Chicken tacos', es: 'Tacos de pollo', items: [
    ['Trailer Park', 'Fried chicken, green chiles and a drizzle of poblano sauce.', 'Pollo frito, chile verde y un toque de salsa poblana.'],
    ['Brushfire', 'Jerk chicken, mango and grilled jalapeños. Diablo sauce on the side.', 'Pollo al estilo jerk, mango y jalapeños asados. Con salsa Diablo aparte.'],
  ]},
  {en: 'Pork & beef tacos', es: 'Tacos de cerdo y res', items: [
    ['Green Chile Pork', 'Pork carnitas, cotija and onion with a squeeze of lime.', 'Carnitas de cerdo, cotija y cebolla con un toque de limón.'],
    ['Crossroads', 'Smoked brisket, avocado and jalapeños with tomatillo salsa.', 'Brisket ahumado, aguacate y jalapeños con salsa de tomatillo.'],
  ]},
];

export function renderTorchysCover({ es }) {
  return `<div class="cx-window-cover" aria-hidden="true"><div class="cx-window-paper">
    <div class="cx-window-plate">South Congress <span>Austin, TX</span></div>
    <strong>${es ? 'Ventanilla' : 'Taco window'}</strong>
    <ul><li>Migas <i>${es ? 'Huevo' : 'Egg'}</i></li><li>Trailer Park <i>${es ? 'Pollo' : 'Chicken'}</i></li><li>Brushfire <i>${es ? 'Pollo jerk' : 'Jerk chicken'}</i></li></ul>
  </div></div>`;
}

function torchys(es) {
  return `<section class="cx-tacos" aria-labelledby="tacos-menu">
    <div class="cx-taco-bill"><div class="cx-window-plate">${es ? 'Menú de muestra' : 'Sample menu'} <span>Austin, TX</span></div>
      <h2 id="tacos-menu">${es ? 'Tacos de ventanilla' : 'Walk-up tacos'}</h2>
      <p class="cx-menu-note">${es ? 'Elige una sección del menú.' : 'Choose a section of the menu.'}</p>
      <div class="cx-menu-list">${tacos.map((group, index) => `<details name="taco-sections"${index === 0 ? ' open' : ''}><summary>${es ? group.es : group.en}</summary><dl>${group.items.map(([name, en, spanish]) => `<div><dt>${name}</dt><dd>${es ? spanish : en}</dd></div>`).join('')}</dl></details>`).join('')}</div>
      <a href="https://torchystacos.com/congress/order">${es ? 'Menú oficial de South Congress' : 'Official South Congress menu'}</a>
    </div>
  </section>`;
}

const artwork = {
  'concept-gucci': gucci,
  'concept-amazon': amazon,
  'concept-whole-foods': wholeFoods,
  'concept-torchys': (_concept, _copy, es) => torchys(es),
};

export function renderConcept({ concept, es, assets }) {
  const copy = es ? concept.es : concept.en;
  const disclosure = es
    ? `Concepto independiente preparado para este portafolio de muestra, sin encargo de ${concept.brand}.`
    : `Independent concept for this portfolio preview. ${concept.brand} did not commission this work.`;
  return `<article class="cx-dossier">
    <header class="cx-intro"><a href="work.html" class="cx-back">${es ? 'Portafolio' : 'Portfolio'}</a>
      <div class="cx-intro-grid"><div><p class="cx-brand">${concept.brand}</p><h1>${copy.title}</h1></div>
        <div class="cx-deck"><p class="cx-small">${copy.category}</p><p>${copy.teaser}</p><p class="cx-ownership">${disclosure}</p></div></div>
    </header>
    ${artwork[concept.slug](concept, copy, es, assets)}
    <aside class="cx-local"><h2>${es ? 'El vínculo con Austin' : 'The Austin connection'}</h2><div><p>${copy.connection}</p><a href="${escape(concept.source)}">${copy.sourceLabel}</a></div></aside>
  </article>`;
}
