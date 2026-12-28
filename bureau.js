(() => {
  const catalogue = document.getElementById('rec6942547301');
  const image = document.getElementById('bureau-image');
  function prepare() {
    for (const card of catalogue.querySelectorAll('.t-catalog__card')) {
      const area = card.querySelector('.t-catalog__card__mediawrapper');
      if (!area || area.hasAttribute('role')) continue;
      area.setAttribute('role', 'button');
      area.tabIndex = 0;
      area.setAttribute('aria-label', 'Посмотреть ' + card.querySelector('.js-product-name').textContent);
    }
  }
  new MutationObserver(prepare).observe(catalogue, {childList:true,subtree:true});
  prepare();
  catalogue.addEventListener('keydown', e => {
    if (e.target.matches('.t-catalog__card__mediawrapper') && ['Enter',' '].includes(e.key)) {
      e.preventDefault();
      e.target.click();
    }
  });
  catalogue.addEventListener('click', e => {
    const area = e.target.closest('.t-catalog__card__mediawrapper');
    if (!area) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    image.classList.add('enlarged'); image.src = area.querySelector('.js-product-img').dataset.original;
    image.alt = area.closest('.t-catalog__card').querySelector('.js-product-name').textContent;
    image.closest('.t-popup').scrollTop = 0;
    document.getElementById('bureau-open').click();
  },true);
})();
const bureauImage = document.getElementById('bureau-image');
bureauImage.addEventListener('click', e => {
  const box = bureauImage.closest('.t-popup');
  const ratio = e.offsetY / bureauImage.offsetHeight;
  const before = bureauImage.getBoundingClientRect().top + e.offsetY;
  bureauImage.classList.toggle('enlarged');
  box.scrollTop += bureauImage.getBoundingClientRect().top + ratio * bureauImage.offsetHeight - before;
});

const contact = document.querySelector('.bureau-contact');
const footer = document.querySelector('#rec7054093401 .t396__artboard');
function placeContact() {
  const panel = contact.parentElement;
  const overlap = Math.max(0, panel.getBoundingClientRect().bottom - footer.getBoundingClientRect().top);
  contact.style.bottom = (overlap + 24) + 'px';
}
const layout = new ResizeObserver(placeContact);
layout.observe(footer);
layout.observe(contact.parentElement);
window.addEventListener('load', placeContact);
window.addEventListener('resize', placeContact);
