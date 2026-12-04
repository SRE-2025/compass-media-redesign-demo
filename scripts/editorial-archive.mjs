const marks = [
  {
    name: 'Hospital Henri Dunant',
    file: 'archive-henri-dunant.webp', width: 585, height: 260,
    en: 'A blue HD monogram beside the Hospital Henri Dunant wordmark',
    es: 'Monograma azul HD junto al nombre Hospital Henri Dunant'
  },
  {
    name: 'Tailwind',
    file: 'archive-tailwind.webp', width: 408, height: 260,
    en: 'Tailwind wordmark with a two-tone blue wing and the line “Fly the Fast Lane”',
    es: 'Nombre Tailwind con un ala en dos tonos de azul y la frase «Fly the Fast Lane»'
  }
];

export function renderArchive({ es, assets }) {
  const lang = es ? 'es' : 'en';
  const url = 'https://compassmedia.io/' + (es ? 'es' : 'en_us') + '/logos/';
  const title = es ? 'Archivo de logotipos' : 'Logo archive';
  const intro = es ? 'Dos piezas de la galería de logotipos publicada por Compass Media.' : 'Two marks from Compass Media’s published logo gallery.';
  const source = es ? 'Ver la galería original' : 'View the original gallery';
  const figures = marks.map((mark) => `<figure><div class="archive-art"><img loading="lazy" decoding="async" src="${assets}${mark.file}" width="${mark.width}" height="${mark.height}" alt="${mark[lang]}"></div><figcaption>${mark.name}</figcaption></figure>`).join('');
  return `<section class="wrap work-archive" aria-labelledby="archive-title"><div class="archive-intro"><h2 id="archive-title">${title}</h2><p>${intro}</p><a class="line-link" href="${url}">${source}</a></div><div class="archive-marks">${figures}</div></section>`;
}
