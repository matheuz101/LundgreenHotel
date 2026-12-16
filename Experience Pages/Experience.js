const filters = document.querySelectorAll('input[name="experience-filter"]');
const cards = document.querySelectorAll('.relax-card');
const status = document.querySelector('[data-experience-status]');

function filterCards(category) {
  let visibleCount = 0;

  cards.forEach((card) => {
    const categories = card.dataset.category.split(/\s+/);
    const isVisible = category === 'all' || categories.includes(category);

    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  if (status) {
    const selectedFilter = document.querySelector(
      'input[name="experience-filter"]:checked'
    );
    const selectedLabel = selectedFilter
      ?.closest('.relax__filter')
      ?.querySelector('span')
      ?.textContent.trim();

    status.textContent =
      category === 'all'
        ? `Showing all ${visibleCount} experiences.`
        : `Showing ${visibleCount} ${selectedLabel || 'filtered'} experiences.`;
  }
}

filters.forEach((filter) => {
  filter.addEventListener('change', () => filterCards(filter.value));
});

const selectedFilter = document.querySelector(
  'input[name="experience-filter"]:checked'
);

if (selectedFilter) {
  filterCards(selectedFilter.value);
}