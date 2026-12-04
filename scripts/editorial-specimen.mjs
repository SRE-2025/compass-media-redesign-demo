const words = {
  en: {
    title: ['One', 'sheet.'], event: 'An exhibition of folded paper',
    date: '17 April 2027', shortDate: '17 APR', time: '6–8 pm',
    admission: 'Free admission', format: 'Opening evening', invitation: 'The invitation',
    context: 'Print and digital invitations for One Sheet, a fictional exhibition of folded paper.',
    join: 'You’re invited.', description: 'See how a single sheet of paper can stand, curve, and hold a shadow.',
    print: 'Folded invitation', digital: 'Vertical announcement',
    open: 'Open the invitation', close: 'Show the cover',
    artLabel: 'One Sheet exhibition concept. An ivory folded invitation and its cobalt vertical announcement.'
  },
  es: {
    title: ['Una', 'hoja.'], event: 'Una exposición de papel plegado',
    date: '17 de abril de 2027', shortDate: '17 ABR', time: '18–20 h',
    admission: 'Entrada libre', format: 'Inauguración', invitation: 'La invitación',
    context: 'Invitaciones impresas y digitales para Una hoja, una exposición ficticia de papel plegado.',
    join: 'Ven a la apertura.', description: 'Descubre cómo una sola hoja de papel puede sostenerse, curvarse y proyectar una sombra.',
    print: 'Invitación plegada', digital: 'Anuncio vertical',
    open: 'Abrir la invitación', close: 'Ver la portada',
    artLabel: 'Concepto de exposición Una hoja. Invitación plegada en marfil junto a su anuncio vertical azul cobalto.'
  }
};

function front(copy) {
  return `<div class="ff-paper ff-front">
    <div class="ff-mark">Fold / Form</div>
    <div class="ff-front-name ff-name"><span>${copy.title[0]}</span><span>${copy.title[1]}</span></div>
    <div class="ff-front-foot"><span>${copy.event}</span><span>${copy.date}</span></div>
  </div>`;
}

function story(copy) {
  return `<div class="ff-paper ff-story">
    <div class="ff-story-top"><span>Fold / Form</span><span>${copy.shortDate}</span></div>
    <div class="ff-sculpture" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="ff-story-bottom">
      <div class="ff-story-name ff-name"><span>${copy.title[0]}</span><span>${copy.title[1]}</span></div>
      <div class="ff-story-foot"><span>${copy.event}</span><span>${copy.time}</span></div>
    </div>
  </div>`;
}

function inside(copy) {
  return `<div class="ff-spread">
    <div class="ff-spread-left"><span class="ff-spread-mark">Fold / Form</span>
      <div class="ff-inside-name ff-name"><span>${copy.title[0]}</span><span>${copy.title[1]}</span></div>
      <span class="ff-spread-tag">${copy.event}</span></div>
    <div class="ff-spread-right"><b>${copy.join}</b><p>${copy.description}</p>
      <div class="ff-spread-date"><strong>${copy.date}</strong><span>${copy.time}</span><span>${copy.admission}</span></div>
    </div></div>`;
}

// Shared artwork keeps the linked preview and the expanded case study visually consistent.
export function renderSpecimenCover({ es }) {
  const copy = words[es ? 'es' : 'en'];
  return `<div class="ff-cover" role="img" aria-label="${copy.artLabel}">
    <div class="ff-cover-art" aria-hidden="true">${front(copy)}${story(copy)}</div>
  </div>`;
}

export function renderSpecimen({ es }) {
  const copy = words[es ? 'es' : 'en'];
  return `<section class="ff-specimen" aria-labelledby="ff-invitation">
    <div class="ff-intro"><h2 id="ff-invitation">${copy.invitation}</h2><p>${copy.context}</p></div>
    <div class="ff-examples">
      <figure class="ff-print-example">
        <div class="ff-stage ff-print-stage">${front(copy)}</div>
        <figcaption>${copy.print}</figcaption>
        <details class="ff-toggle">
          <summary><span class="ff-open">${copy.open}</span><span class="ff-close">${copy.close}</span></summary>
          <div class="ff-stage ff-inside-stage">${inside(copy)}</div>
        </details>
      </figure>
      <figure><div class="ff-stage ff-story-stage">${story(copy)}</div><figcaption>${copy.digital}</figcaption></figure>
    </div></section>`;
}
