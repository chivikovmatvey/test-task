document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  const filterButtons = document.querySelectorAll('.filters__btn');
  const gridContainer = document.getElementById('coursesGrid');
  const cards = Array.from(document.querySelectorAll('.card'));
  const noResultsMessage = document.getElementById('noResults');
  const loadMoreBtn = document.getElementById('loadMoreBtn');

  let activeCategory = 'all';
  let searchQuery = '';
  const itemsPerPage = 9; 
  let visibleItemsCount = itemsPerPage;

  function updateCategoryCounts() {
    const counts = {};

    cards.forEach(card => {
      const category = card.dataset.category;
      counts[category] = (counts[category] || 0) + 1;
    });

    filterButtons.forEach(btn => {
      const category = btn.dataset.category;
      const countSpan = btn.querySelector('.filters__count');

      if (countSpan) {
        if (category === 'all') {
          countSpan.textContent = cards.length;
        } else {
          countSpan.textContent = counts[category] || 0;
        }
      }
    });
  }

  updateCategoryCounts();

  function filterCards() {
    let visibleCount = 0;
    let hasResults = false;

    cards.forEach(card => {
      const cardCategory = card.dataset.category;
      const cardTitle = card.querySelector('.card__title').textContent.toLowerCase();

      const matchesCategory = activeCategory === 'all' || cardCategory === activeCategory;
      const matchesSearch = cardTitle.includes(searchQuery);

      if (matchesCategory && matchesSearch) {
        if (searchQuery !== '' || activeCategory !== 'all') {
          card.style.display = 'flex';
        } else {
          if (visibleCount < visibleItemsCount) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        }
        if (card.style.display === 'flex') {
          hasResults = true;
          visibleCount++;
        }
      } else {
        card.style.display = 'none';
      }
    });
    noResultsMessage.style.display = hasResults ? 'none' : 'block';
    if (searchQuery !== '' || activeCategory !== 'all' || visibleCount >= cards.length) {
      loadMoreBtn.style.display = 'none';
    } else {
      loadMoreBtn.style.display = 'inline-flex';
    }
  }
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('filters__btn--active'));
      btn.classList.add('filters__btn--active');
      activeCategory = btn.dataset.category;
      filterCards();
    });
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    filterCards();
  });

  loadMoreBtn.addEventListener('click', () => {
    visibleItemsCount += 3;
    filterCards();
  });

  filterCards();
});