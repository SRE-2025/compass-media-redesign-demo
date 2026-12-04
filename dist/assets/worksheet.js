(() => {
  const sheet = document.querySelector('[data-worksheet]');
  if (!sheet) return;

  const isSpanish = document.documentElement.lang === 'es';
  const text = isSpanish ? {
    saved: 'Borrador guardado en este navegador.',
    unavailable: 'El navegador no puede guardar tu borrador. Descarga una copia antes de salir.',
    empty: 'Añade un nombre o algún detalle de un proyecto antes de descargar la lista.',
    downloaded: 'Se ha solicitado la descarga. Ya puedes compartir el archivo con tu equipo de diseño.',
    failed: 'El navegador no pudo descargar el archivo. Puedes seleccionar y copiar el texto que aparece debajo.',
    file: 'Compass-seleccion-de-proyectos.txt'
  } : {
    saved: 'Draft saved in this browser.',
    unavailable: 'Your browser can’t save this draft. Download a copy before leaving.',
    empty: 'Add a name or a project detail before downloading the list.',
    downloaded: 'Download requested. You can share the file with your design team.',
    failed: 'Your browser couldn’t download the file. You can select and copy the text below.',
    file: 'Compass-portfolio-selection.txt'
  };
  const keyPrefix = 'compass-media-redesign.portfolio-selection.v1.';
  const slots = Array.from(sheet.querySelectorAll('[data-slot]'));
  const download = sheet.querySelector('[data-download]');
  const status = sheet.querySelector('[data-status]');
  const pendingWrites = new Set();
  let storageFailed = false;
  let fallback = null;

  function announce(message) {
    const combined = storageFailed ? [message, text.unavailable].filter(Boolean).join(' ') : message;
    if (status.textContent !== combined) status.textContent = combined;
  }

  function updateClient(slot) {
    slot.querySelector('.selection-client').textContent = slot.querySelector('[data-field="client"]').value.trim();
  }

  const fields = new Map();
  for (const slot of slots) {
    for (const field of slot.querySelectorAll('[data-field]')) {
      const key = `${keyPrefix}${slot.dataset.slot}.${field.dataset.field}`;
      fields.set(key, { field, slot });
      try {
        field.value = (localStorage.getItem(key) || '').slice(0, field.maxLength);
      } catch {
        storageFailed = true;
      }
      field.addEventListener('input', () => {
        if (field.dataset.field === 'client') updateClient(slot);
        if (fallback) { fallback.remove(); fallback = null; }
        pendingWrites.add(key);
        try {
          for (const pending of pendingWrites) {
            const { value } = fields.get(pending).field;
            if (value) localStorage.setItem(pending, value);
            else localStorage.removeItem(pending);
            pendingWrites.delete(pending);
          }
          storageFailed = false;
          announce(text.saved);
        } catch {
          storageFailed = true;
          announce('');
        }
      });
    }
    updateClient(slot);
  }
  if (storageFailed) announce('');
  window.addEventListener('storage', (event) => {
    const changed = event.key ? [fields.get(event.key)].filter(Boolean) : [...fields.values()];
    for (const { field, slot } of changed) {
      if (pendingWrites.has(`${keyPrefix}${slot.dataset.slot}.${field.dataset.field}`)) continue;
      field.value = (event.newValue || '').slice(0, field.maxLength);
      if (field.dataset.field === 'client') updateClient(slot);
    }
  });

  download.disabled = false;
  download.addEventListener('click', () => {
    const entries = [];
    for (const slot of slots) {
      const notes = [];
      for (const field of slot.querySelectorAll('[data-field]')) {
        const value = field.value.trim();
        if (value) notes.push(`${field.labels[0].textContent}\n${value}`);
      }
      if (notes.length) entries.push([slot.querySelector('.selection-slot').textContent, ...notes].join('\n\n'));
    }
    if (!entries.length) {
      slots[0].open = true;
      slots[0].querySelector('input').focus();
      announce(text.empty);
      return;
    }
    const content = ['Compass Media', sheet.querySelector('h1').textContent, '', entries.join('\n\n────────\n\n')].join('\n') + '\n';
    try {
      const url = URL.createObjectURL(new Blob(['\ufeff', content], { type: 'text/plain;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = text.file;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      announce(text.downloaded);
    } catch {
      if (!fallback) {
        fallback = document.createElement('pre');
        fallback.className = 'selection-export';
        status.after(fallback);
      }
      fallback.textContent = content;
      announce(text.failed);
    }
  });
})();
