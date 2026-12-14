const gallery = document.querySelector("[data-room-gallery]");

if (!(gallery instanceof HTMLElement)) {
  throw new Error("The room photo gallery could not be found.");
}

const slides = Array.from(gallery.querySelectorAll("[data-gallery-slide]"));
const dots = Array.from(gallery.querySelectorAll("[data-gallery-dot]"));
const previousButton = gallery.querySelector("[data-gallery-previous]");
const nextButton = gallery.querySelector("[data-gallery-next]");

if (slides.length === 0 || slides.length !== dots.length || !previousButton || !nextButton) {
  throw new Error("The room photo gallery controls are incomplete.");
}

let activeSlide = 0;

function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, slideIndex) => {
    slide.hidden = slideIndex !== activeSlide;
  });

  dots.forEach((dot, dotIndex) => {
    dot.setAttribute("aria-pressed", String(dotIndex === activeSlide));
  });
}

previousButton.addEventListener("click", () => showSlide(activeSlide - 1));
nextButton.addEventListener("click", () => showSlide(activeSlide + 1));

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => showSlide(index));
});
