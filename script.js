document.addEventListener('DOMContentLoaded', () => {
  // Профиль
  const profileBtn = document.getElementById('profile-btn');
  profileBtn && profileBtn.addEventListener('click', () => {
    alert('Открыть профиль (здесь будет переход или модал).');
  });

  // Создать накладную
  const createBtn = document.getElementById('create-btn');
  createBtn && createBtn.addEventListener('click', () => {
    alert('Открыть форму создания накладной.');
  });

  // Поиск
  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  searchBtn && searchBtn.addEventListener('click', () => doSearch(searchInput.value));
  searchInput && searchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') doSearch(searchInput.value); });
});

function doSearch(query){
  const list = document.getElementById('list');
  if(!list) return;
  const term = String(query || '').trim().toLowerCase();
  const cards = Array.from(list.querySelectorAll('.card'));
  if(!term){
    cards.forEach(c => c.style.display = '');
    return;
  }
  cards.forEach(c => {
    const text = c.innerText.toLowerCase();
    c.style.display = text.includes(term) ? '' : 'none';
  });
}
