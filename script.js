const cards = [...document.querySelectorAll('.book-card')];
const filters = [...document.querySelectorAll('.filter')];
const searchInput = document.querySelector('#searchInput');
const emptyState = document.querySelector('#emptyState');
const selectedCount = document.querySelector('#selectedCount');
const cartModal = document.querySelector('#cartModal');
const selectedList = document.querySelector('#selectedList');
const selectedTotal = document.querySelector('#selectedTotal');
const clearButton = document.querySelector('#clearButton');
const cartButton = document.querySelector('#cartButton');

let activeFilter = 'all';
const selected = new Map();

function updateCatalogue() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;

  cards.forEach(card => {
    const matchesFilter = activeFilter === 'all' || card.dataset.category === activeFilter;
    const matchesSearch = `${card.dataset.title} ${card.dataset.author}`.toLowerCase().includes(query);
    const show = matchesFilter && matchesSearch;
    card.hidden = !show;
    if (show) visible++;
  });

  emptyState.hidden = visible !== 0;
}

function updateSelection() {
  selectedCount.textContent = selected.size;
  selectedList.innerHTML = '';

  let total = 0;
  selected.forEach(item => {
    total += item.price;
    const li = document.createElement('li');
    li.innerHTML = `<span>${item.title}</span><strong>$${item.price.toFixed(2)}</strong>`;
    selectedList.appendChild(li);
  });

  selectedTotal.textContent = `Total: $${total.toFixed(2)}`;
}

filters.forEach(filter => {
  filter.addEventListener('click', () => {
    filters.forEach(button => button.classList.remove('filter--active'));
    filter.classList.add('filter--active');
    activeFilter = filter.dataset.filter;
    updateCatalogue();
  });
});

searchInput.addEventListener('input', updateCatalogue);

cards.forEach(card => {
  const button = card.querySelector('.select-button');
  button.addEventListener('click', () => {
    const title = card.dataset.title;
    const price = Number(card.querySelector('strong').textContent.replace('$', ''));

    if (selected.has(title)) {
      selected.delete(title);
      button.classList.remove('selected');
      button.textContent = 'Select';
    } else {
      selected.set(title, { title, price });
      button.classList.add('selected');
      button.textContent = 'Selected';
    }
    updateSelection();
  });
});

function openModal() {
  cartModal.hidden = false;
  updateSelection();
}

function closeModal() {
  cartModal.hidden = true;
}

cartButton.addEventListener('click', openModal);
document.querySelectorAll('[data-close]').forEach(element => element.addEventListener('click', closeModal));

clearButton.addEventListener('click', () => {
  selected.clear();
  cards.forEach(card => {
    const button = card.querySelector('.select-button');
    button.classList.remove('selected');
    button.textContent = 'Select';
  });
  updateSelection();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeModal();
});

updateCatalogue();
updateSelection();
