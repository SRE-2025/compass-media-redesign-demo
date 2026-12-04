const words = {
  en: {
    title: 'Portfolio selection',
    intro: 'Choose up to three projects that represent the work you’d like to win next. Start with the one you want people to remember.',
    usage: 'Your choices stay in this browser. Download the list when you’re ready to share it with your design team.',
    slots: ['Lead project', 'Second project', 'Third project'],
    fields: [
      ['client', 'Client or project name', ''],
      ['story', 'The story', 'What did the client need, and what made the work worth showing?'],
      ['role', 'Compass’s contribution', 'What did your team lead or deliver?'],
      ['assets', 'Approved work to feature', 'Paste a link to a folder, reel, or campaign.'],
      ['notes', 'Results or publishing notes', 'Include a result you can document or anything that needs the client’s approval.']
    ],
    download: 'Download selections',
    noScript: 'Enable JavaScript to save and download your selections.'
  },
  es: {
    title: 'Selección de proyectos',
    intro: 'Elige hasta tres proyectos que representen el tipo de trabajo que quieres atraer. Empieza por el que te gustaría que todos recordaran.',
    usage: 'Tus elecciones se guardan en este navegador. Descarga la lista cuando quieras compartirla con tu equipo de diseño.',
    slots: ['Proyecto principal', 'Segundo proyecto', 'Tercer proyecto'],
    fields: [
      ['client', 'Nombre del cliente o proyecto', ''],
      ['story', 'La historia', '¿Qué necesitaba el cliente y por qué vale la pena mostrar este proyecto?'],
      ['role', 'La aportación de Compass', '¿Qué dirigió o produjo tu equipo?'],
      ['assets', 'Material aprobado para mostrar', 'Pega el enlace a una carpeta, un reel o una campaña.'],
      ['notes', 'Resultados o notas de publicación', 'Incluye un resultado que puedas documentar o indica qué requiere la aprobación del cliente.']
    ],
    download: 'Descargar selección',
    noScript: 'Activa JavaScript para guardar y descargar tu selección.'
  }
};

function fieldMarkup([key, label, hint], index) {
  const id = `feature-${index}-${key}`;
  const hintId = `${id}-hint`;
  const attributes = `id="${id}" data-field="${key}"${hint ? ` aria-describedby="${hintId}"` : ''}`;
  const limit = key === 'client' ? 160 : key === 'assets' ? 2048 : 1600;
  const control = key === 'client' || key === 'assets'
    ? `<input ${attributes} maxlength="${limit}" type="text"${key === 'assets' ? ' inputmode="url" spellcheck="false" autocapitalize="none"' : ''}>`
    : `<textarea ${attributes} maxlength="${limit}" rows="2"></textarea>`;
  return `<div class="selection-field"><label for="${id}">${label}</label>${hint ? `<p id="${hintId}">${hint}</p>` : ''}${control}</div>`;
}

export function writePortfolioWorksheet({ es, assets, save }) {
  const copy = words[es ? 'es' : 'en'];
  const projects = copy.slots.map((slot, index) => `<details class="selection-project" data-slot="${index}"${index === 0 ? ' open' : ''}>
    <summary><span><span class="selection-slot">${slot}</span><span class="selection-client"></span></span></summary>
    <div class="selection-fields">${copy.fields.map((field) => fieldMarkup(field, index)).join('')}</div>
  </details>`).join('');
  save('portfolio-selection', `${copy.title} | Compass Media`, copy.intro,
    `<link rel="stylesheet" href="${assets}worksheet.css?v=2">
    <section class="wrap selection" data-worksheet>
      <header class="selection-intro"><h1>${copy.title}</h1><p class="lead">${copy.intro}</p></header>
      <div class="selection-list">${projects}</div>
      <div class="selection-actions"><p>${copy.usage}</p><button class="button" type="button" data-download disabled>${copy.download}</button></div>
      <p class="selection-status" role="status" data-status></p><noscript><p>${copy.noScript}</p></noscript>
    </section><script defer src="${assets}worksheet.js?v=1"></script>`, '');
}
