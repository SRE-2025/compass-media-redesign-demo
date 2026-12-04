const disclosure = document.querySelector('.compass-disclosure');
if (disclosure) {
  const trigger = disclosure.querySelector('summary');
  function closeOutside(event) {
    if (disclosure.open && !disclosure.contains(event.target)) disclosure.open = false;
  }
  document.addEventListener('pointerdown', closeOutside);
  document.addEventListener('focusin', closeOutside);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && disclosure.open) {
      disclosure.open = false;
      trigger.focus();
      event.preventDefault();
    }
  });
}
