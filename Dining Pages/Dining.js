const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
const restaurantCards = Array.from(document.querySelectorAll("[data-categories]"));
const filterStatus = document.querySelector("[data-filter-status]");
const languageToggle = document.querySelector("[data-language-toggle]");
const textNodes = document.querySelectorAll("[data-en][data-sv]");
const ariaNodes = document.querySelectorAll("[data-aria-en][data-aria-sv]");
const imageAltNodes = document.querySelectorAll("[data-alt-en][data-alt-sv]");

let currentLanguage = "en";
let activeFilter = "all";

function updateFilterStatus(visibleCount) {
  if (!filterStatus) return;

  if (currentLanguage === "sv") {
    filterStatus.textContent = `${visibleCount} matställen visas.`;
  } else {
    filterStatus.textContent = `${visibleCount} dining spaces shown.`;
  }
}

function applyFilter(filter) {
  activeFilter = filter;
  let visibleCount = 0;

  restaurantCards.forEach((card) => {
    const categories = card.dataset.categories.split(/\s+/);
    const isVisible = filter === "all" || categories.includes(filter);
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  updateFilterStatus(visibleCount);
}

function setLanguage(language) {
  const languageSuffix = language === "sv" ? "Sv" : "En";
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = language === "sv" ? "Lundgreen – Mat & dryck" : "Lundgreen – Dining";

  textNodes.forEach((node) => {
    node.textContent = node.dataset[language];
  });

  ariaNodes.forEach((node) => {
    node.setAttribute("aria-label", node.dataset[`aria${languageSuffix}`]);
  });

  imageAltNodes.forEach((image) => {
    image.alt = image.dataset[`alt${languageSuffix}`];
  });

  if (languageToggle) {
    languageToggle.textContent = language === "sv" ? "Svenska" : "English";
    languageToggle.setAttribute("aria-label", language === "sv" ? "Byt till engelska" : "Switch to Swedish");
    languageToggle.setAttribute("aria-pressed", String(language === "sv"));
  }

  applyFilter(activeFilter);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
});

if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    setLanguage(currentLanguage === "en" ? "sv" : "en");
  });
}

applyFilter(activeFilter);
