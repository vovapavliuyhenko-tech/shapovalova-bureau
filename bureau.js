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
(() => {
  const selector = '#rec7063147601 .t-datepicker__wrapper';
  const field = document.querySelector(selector+' input');
  if (!field || !window.HTMLDialogElement) return;
  const panel = document.createElement('dialog');
  panel.id = 'wedding-calendar';
  panel.lang = 'ru';
  panel.setAttribute('aria-label','Дата свадьбы');
  panel.innerHTML = `
    <header><button type="button" data-cancel>Отмена</button><strong>Дата свадьбы</strong><button type="button" data-done>Готово</button></header>
    <div class="months"><select aria-label="Месяц"></select><select aria-label="Год"></select>
    <button type="button" aria-label="Предыдущий месяц">‹</button><button type="button" aria-label="Следующий месяц">›</button></div>
    <div class="week" aria-hidden="true">Пн Вт Ср Чт Пт Сб Вс</div>
    <div class="days"></div><output aria-live="polite"></output>`;
  document.body.append(panel);
  const [month,year]=panel.querySelectorAll('select');
  const [prev,next]=panel.querySelectorAll('.months button');
  const days=panel.querySelector('.days'), done=panel.querySelector('[data-done]');
  const week=panel.querySelector('.week');
  week.replaceChildren(...week.textContent.split(' ').map(v=>Object.assign(document.createElement('span'),{textContent:v})));
  const names='Январь Февраль Март Апрель Май Июнь Июль Август Сентябрь Октябрь Ноябрь Декабрь'.split(' ');
  names.forEach((v,i)=>month.add(new Option(v,i)));
  const format=d=>d.toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'});
  const index=d=>d.getFullYear()*12+d.getMonth();
  let selected, first, page;
  function draw(){
    const y=Math.floor(page/12),m=page%12;
    year.value=y;month.value=m;
    for(const option of month.options) option.disabled=y*12+Number(option.value)<index(first);
    prev.disabled=page<=index(first);
    next.disabled=page>=9999*12+11;
    days.replaceChildren();
    for(let i=1;i<=new Date(y,m+1,0).getDate();i++){
      const d=new Date(y,m,i);
      const button=document.createElement('button');
      button.type='button';button.textContent=i;
      if(i===1)button.style.gridColumnStart=(d.getDay()+6)%7+1;
      button.disabled=d<first;
      button.setAttribute('aria-label',format(d));
      button.setAttribute('aria-pressed',String(+selected===+d));
      button.onclick=()=>{
        selected=d;
        days.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
        button.setAttribute('aria-pressed','true');
        summary();
      };
      days.append(button);
    }
    summary();
  }
  function summary(){
    done.disabled=!selected;
    panel.querySelector('output').textContent=selected?format(selected):'Выберите дату начиная с завтра';
  }
  function open(){
    if(panel.open||field.disabled)return;
    const now=new Date();
    first=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
    const [day,m,y]=field.value.split('-').map(Number);
    const current=new Date(y,m-1,day);
    selected=current>=first&&current.getDate()===day&&current.getMonth()===m-1?current:null;
    page=index(selected||first);
    year.replaceChildren();
    for(let v=first.getFullYear();v<=Math.max(first.getFullYear()+30,Math.floor(page/12));v++)year.add(new Option(v,v));
    draw();panel.showModal();
  }
  month.onchange=year.onchange=()=>{page=Math.max(index(first),Number(year.value)*12+Number(month.value));draw()};
  prev.onclick=()=>{page--;draw()};
  next.onclick=()=>{page++;if(page%12===0&&year.options[year.length-1].value<page/12)year.add(new Option(page/12,page/12));draw()};
  panel.querySelector('[data-cancel]').onclick=()=>panel.close();
  panel.onclick=e=>{if(e.target===panel){
    const r=panel.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close();
  }};
  done.onclick=()=>{
    if(!selected)return;
    const pad=n=>String(n).padStart(2,'0');
    field.value=[pad(selected.getDate()),pad(selected.getMonth()+1),selected.getFullYear()].join('-');
    for(const type of ['input','change'])field.dispatchEvent(new Event(type,{bubbles:true}));
    panel.close();
  };
  field.setAttribute('aria-haspopup','dialog');
  field.setAttribute('aria-label','Дата свадьбы');
  field.setAttribute('inputmode','none');
  for(const type of ['mousedown','click','keydown'])document.addEventListener(type,e=>{
    if(panel.open&&type==='keydown'&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();panel.close();return}
    if(!e.target.closest(selector)||type==='keydown'&&!['Enter',' '].includes(e.key))return;
    e.stopImmediatePropagation();e.preventDefault();
    if(type!=='mousedown')open();
  },true);
})();
