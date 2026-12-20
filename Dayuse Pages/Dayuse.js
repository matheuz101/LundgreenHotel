const rc = document.querySelector(".rc");

if (rc) {
  const track = rc.querySelector(".rc__track");
  const viewport = rc.querySelector(".rc__viewport");
  const cards = Array.from(rc.querySelectorAll(".rc-card"));
  const prev = rc.querySelector(".rc__btn--prev");
  const next = rc.querySelector(".rc__btn--next");
  let active = cards.findIndex((card) => card.classList.contains("is-active"));
  let currentShift = 0;
  let pointerStartX = null;
  let pointerStartShift = 0;
  let isDragging = false;
  let suppressClick = false;
  let realignTimer;

  if (track && viewport && cards.length) {
    if (active < 0) active = 0;

    function updatePosition() {
      const trackStyle = getComputedStyle(track);
      const gutter = parseFloat(trackStyle.paddingLeft) || 0;
      const gap = parseFloat(trackStyle.columnGap) || 0;
      const previous = cards[active - 1];
      const activeCard = cards[active];
      const firstVisible =
        previous &&
        previous.getBoundingClientRect().width + gap + activeCard.getBoundingClientRect().width <= viewport.clientWidth
          ? previous
          : activeCard;
      const maxShift = Math.max(0, track.scrollWidth - viewport.clientWidth);
      const shift = Math.min(Math.max(0, firstVisible.offsetLeft - gutter), maxShift);

      currentShift = -shift;
      track.style.transform = `translateX(${currentShift}px)`;
    }

    function go(index) {
      active = Math.max(0, Math.min(cards.length - 1, index));

      cards.forEach((card, cardIndex) => {
        const isActive = cardIndex === active;
        card.classList.toggle("is-active", isActive);
        card.setAttribute("aria-pressed", String(isActive));
      });

      if (prev) prev.disabled = active === 0;
      if (next) next.disabled = active === cards.length - 1;

      requestAnimationFrame(() => requestAnimationFrame(updatePosition));
    }

    function finishDrag(event, commit) {
      if (pointerStartX === null) return;

      const distance = event.clientX - pointerStartX;
      const didDrag = isDragging;
      pointerStartX = null;
      isDragging = false;
      rc.classList.remove("is-dragging");

      if (!didDrag) return;

      if (commit) {
        suppressClick = true;
        window.setTimeout(() => {
          suppressClick = false;
        }, 0);

        const threshold = Math.max(32, viewport.clientWidth * 0.08);
        if (Math.abs(distance) >= threshold) {
          go(active + (distance < 0 ? 1 : -1));
        } else {
          go(active);
        }
      } else {
        go(active);
      }
    }

    if (prev) prev.addEventListener("click", () => go(active - 1));
    if (next) next.addEventListener("click", () => go(active + 1));

    cards.forEach((card, index) => {
      card.addEventListener("click", (event) => {
        if (suppressClick) {
          event.preventDefault();
          suppressClick = false;
          return;
        }

        go(index);
      });

      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          go(index);
        } else if (event.key === "ArrowRight" || event.key === "ArrowLeft" || event.key === "Home" || event.key === "End") {
          event.preventDefault();
          const target =
            event.key === "Home"
              ? 0
              : event.key === "End"
                ? cards.length - 1
                : index + (event.key === "ArrowRight" ? 1 : -1);
          const nextIndex = Math.max(0, Math.min(cards.length - 1, target));
          go(nextIndex);
          cards[nextIndex].focus();
        }
      });
    });

    viewport.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;

      pointerStartX = event.clientX;
      pointerStartShift = track.getBoundingClientRect().left - viewport.getBoundingClientRect().left;
      currentShift = pointerStartShift;
    });

    viewport.addEventListener(
      "pointermove",
      (event) => {
        if (pointerStartX === null) return;

        const distance = event.clientX - pointerStartX;
        if (!isDragging && Math.abs(distance) > 8) {
          isDragging = true;
          rc.classList.add("is-dragging");
          viewport.setPointerCapture(event.pointerId);
        }

        if (isDragging) {
          event.preventDefault();
          const maxShift = Math.max(0, track.scrollWidth - viewport.clientWidth);
          currentShift = Math.max(-maxShift, Math.min(0, pointerStartShift + distance));
          track.style.transform = `translateX(${currentShift}px)`;
        }
      },
      { passive: false }
    );

    viewport.addEventListener("pointerup", (event) => finishDrag(event, true));
    viewport.addEventListener("pointercancel", (event) => finishDrag(event, false));

    cards.forEach((card) => {
      card.addEventListener("transitionend", (event) => {
        if (event.propertyName !== "flex-basis") return;

        rc.classList.add("is-realigning");
        updatePosition();
        window.clearTimeout(realignTimer);
        realignTimer = window.setTimeout(() => {
          rc.classList.remove("is-realigning");
        }, 220);
      });
    });

    window.addEventListener("resize", updatePosition);
    go(active);
  }
}

const languageToggle = document.querySelector("[data-language-toggle]");
const textNodes = document.querySelectorAll("[data-en][data-sv]");
const ariaNodes = document.querySelectorAll("[data-aria-en][data-aria-sv]");
let currentLanguage = "en";

function setLanguage(language) {
  const languageSuffix = language === "sv" ? "Sv" : "En";
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = language === "sv" ? "Lundgreen – Dagsbesök" : "Lundgreen – Day Use";

  textNodes.forEach((node) => {
    node.textContent = node.dataset[language];
  });

  ariaNodes.forEach((node) => {
    node.setAttribute("aria-label", node.dataset[`aria${languageSuffix}`]);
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