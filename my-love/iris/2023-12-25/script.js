(() => {
  "use strict";

  const gift = document.getElementById("gift");
  const giftTrigger = document.getElementById("gift-trigger");
  const greetingCard = document.getElementById("greeting-card");
  const giftHint = document.getElementById("gift-hint");
  const sparkleLayer = document.getElementById("gift-sparkles");
  const snowfall = document.querySelector(".snowfall");
  const snowToggle = document.getElementById("snow-toggle");

  if (!gift || !giftTrigger || !greetingCard) {
    return;
  }

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const SPARKLE_COLORS = ["#f6df98", "#fff5d6", "#ffd166", "#ff8c8c"];
  const SPARKLE_COUNT = 16;

  /**
   * Emits a brief burst of golden sparkles from the top of the gift box.
   */
  function emitSparkles() {
    if (!sparkleLayer || reducedMotionQuery.matches) {
      return;
    }

    sparkleLayer.replaceChildren();
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < SPARKLE_COUNT; i += 1) {
      const particle = document.createElement("span");
      particle.className = "sparkle";

      const angle = -Math.PI * (0.12 + Math.random() * 0.76);
      const distance = 90 + Math.random() * 110;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance - 20;
      const size = 5 + Math.random() * 6;
      const color = SPARKLE_COLORS[i % SPARKLE_COLORS.length];

      particle.style.setProperty("--tx", `${tx.toFixed(1)}px`);
      particle.style.setProperty("--ty", `${ty.toFixed(1)}px`);
      particle.style.setProperty("--sparkle-size", `${size.toFixed(1)}px`);
      particle.style.setProperty("--sparkle-color", color);
      particle.style.animationDelay = `${(Math.random() * 140).toFixed(0)}ms`;

      particle.addEventListener("animationend", () => particle.remove(), { once: true });
      fragment.appendChild(particle);
    }

    sparkleLayer.appendChild(fragment);
  }

  /**
   * Updates the gift's open/closed visual state and accessibility attributes.
   * @param {boolean} isOpen
   */
  function setGiftOpen(isOpen) {
    gift.dataset.open = String(isOpen);
    giftTrigger.setAttribute("aria-expanded", String(isOpen));
    giftTrigger.setAttribute(
      "aria-label",
      isOpen ? "蓋上聖誕禮物盒" : "打開聖誕禮物盒"
    );
    greetingCard.setAttribute("aria-hidden", String(!isOpen));

    if (giftHint) {
      giftHint.textContent = isOpen
        ? "再次點擊禮物盒可蓋上蓋子 🎀"
        : "點擊禮物盒拆開驚喜 ✨";
    }

    if (isOpen) {
      emitSparkles();
    }
  }

  /**
   * Toggles the gift box between open and closed states.
   */
  function toggleGift() {
    const isCurrentlyOpen = gift.dataset.open === "true";
    setGiftOpen(!isCurrentlyOpen);
  }

  giftTrigger.addEventListener("click", toggleGift);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && gift.dataset.open === "true") {
      setGiftOpen(false);
      giftTrigger.focus();
    }
  });

  // Pause / resume ambient snowfall animation (WCAG 2.2.2)
  if (snowfall && snowToggle) {
    const label = snowToggle.querySelector(".motion-toggle__label");

    snowToggle.addEventListener("click", () => {
      const isPaused = snowfall.classList.toggle("snowfall--paused");
      const nextText = isPaused ? "恢復飄雪" : "暫停飄雪";

      if (label) {
        label.textContent = nextText;
      }
      snowToggle.setAttribute("aria-label", `${nextText}動畫`);
    });
  }
})();
