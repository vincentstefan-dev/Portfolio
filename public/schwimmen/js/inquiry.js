// WhatsApp inquiry preview.
export function startInquiry() {
  const dialog = document.querySelector('.dialog');
  const program = dialog.querySelector('[name=program]');
  const site = dialog.querySelector('[name=site]');
  const draft = dialog.querySelector('[data-draft]');
  let level = '';
  const render = () => {
    if (site.value === 'carretera') { // not open yet: ask to be told
      draft.textContent = 'Hola, Schwimmen. Quisiera que me avisen cuando abra la sede de Carretera a El Salvador. ¡Gracias!';
      return;
    }
    const branch = site.value ? ' en la sede de ' + site.selectedOptions[0].textContent : '';
    const request = program.value === 'orientacion' ? 'recibir orientación para elegir una clase de natación' :
      'consultar los horarios, precios y cupos de ' + program.selectedOptions[0].textContent + (level && program.value === 'niveles' ? ', nivel ' + level : '');
    draft.textContent = 'Hola, Schwimmen. Quisiera ' + request + branch + '. ¡Gracias!';
  };
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-consult]');
    if (!button) return;
    program.value = button.dataset.consult || 'orientacion';
    site.value = button.dataset.site || '';
    level = button.dataset.level || '';
    render();
    dialog.showModal();
  });
  dialog.addEventListener('change', render);
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
}
