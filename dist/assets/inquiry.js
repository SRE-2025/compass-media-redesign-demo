const inquiry = document.querySelector('[data-inquiry]');
if (inquiry) {
  const select = inquiry.querySelector('#project-service');
  const prompt = inquiry.querySelector('#brief-prompt');
  const email = inquiry.querySelector('[data-brief-email]');
  const switches = document.querySelectorAll('a.language');
  const options = Array.from(select.options);

  function showChoice() {
    const choice = select.selectedOptions[0];
    prompt.textContent = choice.dataset.prompt;
    email.href = choice.dataset.email;
    for (const link of switches) {
      const url = new URL(link.href);
      if (choice.value) url.searchParams.set('service', choice.value);
      else url.searchParams.delete('service');
      link.href = url.href;
    }
  }

  const requested = new URL(window.location.href).searchParams.get('service');
  select.value = options.some((option) => option.value === requested) ? requested : '';
  showChoice();
  select.addEventListener('change', () => {
    showChoice();
    const url = new URL(window.location.href);
    if (select.value) url.searchParams.set('service', select.value);
    else url.searchParams.delete('service');
    history.replaceState(history.state, '', url.href);
  });
  select.closest('.inquiry-field').hidden = false;
}
