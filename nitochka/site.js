const form = document.querySelector('form');
const format = form.elements.format;

document.querySelectorAll('[data-format]').forEach((link) => {
  link.addEventListener('click', () => { format.value = link.dataset.format; });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const values = new FormData(form);
  const message = [
    'Здравствуйте! Хочу обсудить событие.',
    'Имя: ' + values.get('name').trim(),
    'Формат: ' + values.get('format'),
    values.get('details').trim()
  ].filter(Boolean).join('\n');
  window.location.assign('https://wa.me/79186684922?text=' + encodeURIComponent(message));
});
