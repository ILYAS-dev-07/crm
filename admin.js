// Контент для админ-пунктов (заменяем основной список)
const tariffsContent = `<div class="panel"><h3>Тарифы</h3><p>Здесь будут настройки тарифов.</p></div>`;
const ratesContent   = `<div class="panel"><h3>Курс Валют</h3><p>Здесь будут курсы валют.</p></div>`;
const usersContent   = `<div class="panel"><h3>Пользователи</h3><p>Здесь будет список пользователей.</p></div>`;

document.addEventListener('click', (e)=>{
  if(!e.target) return;
  if(e.target.id === 'tariffs') openPanel(tariffsContent, 'Админ: Тарифы');
  if(e.target.id === 'rates') openPanel(ratesContent, 'Админ: Курс Валют');
  if(e.target.id === 'users') openPanel(usersContent, 'Админ: Пользователи');
});

function openPanel(html, title){
  const main = document.querySelector('.main-content');
  if(!main) return;
  const list = main.querySelector('#list');
  if(list) list.innerHTML = html;
  const h1 = document.querySelector('.page-header h1');
  if(h1) h1.textContent = title;
}
