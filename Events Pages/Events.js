const languageToggle = document.querySelector("[data-language-toggle]");
const textNodes = document.querySelectorAll("[data-en][data-sv]");
const ariaNodes = document.querySelectorAll("[data-aria-en][data-aria-sv]");
const imageAltNodes = document.querySelectorAll("[data-alt-en][data-alt-sv]");

let currentLanguage = "en";

function setLanguage(language) {
  const languageSuffix = language === "sv" ? "Sv" : "En";
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = language === "sv" ? "Lundgreen – Evenemang & bröllop" : "Lundgreen – Events & Weddings";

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
}

if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    setLanguage(currentLanguage === "en" ? "sv" : "en");
  });
}