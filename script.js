// Калька открывается на той же странице и возвращает фокус на кнопку.
const sheet = document.querySelector('#tracing');
const title = document.querySelector('#sheet-title');
const description = document.querySelector('#sheet-description');
const close = document.querySelector('.close');
let opener = null;
const content = {
  about: ['Обо мне', 'Текст о дизайнере появится после согласования.'],
  identity: ['Логотип и фирменный стиль', 'Создание логотипов и разработка фирменных стилей.'],
  web: ['Сайты', 'Лендинги, многостраничные сайты и интернет-магазины.'],
  print: ['Дизайн полиграфии', 'Меню, сертификаты, открытки, журналы, каталоги и оформление прайсов.'],
  ai: ['AI production', 'Видеоролики и серии изображений, созданные с помощью искусственного интеллекта.']
};
function closeSheet(){sheet.hidden=true;if(opener) opener.focus();}
document.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>{opener=button;const item=content[button.dataset.open];title.textContent=item[0];description.textContent=item[1];sheet.hidden=false;close.focus();}));
close.addEventListener('click',closeSheet);
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!sheet.hidden)closeSheet();});
