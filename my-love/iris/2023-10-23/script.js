/**
 * Birthday Card Interactions & Milestone Day Counter
 * Calculates elapsed calendar days from key relationship dates
 * and manages the accessible 3D card open/close state.
 */

const MILESTONE_DATES = Object.freeze({
  acquaintance: "2023-02-15",
  together: "2023-04-23",
});

const CARD_TIME_ZONE = "Asia/Taipei";
const CONFETTI_COLORS = ["#c85a48", "#e8a855", "#f2c6b4", "#d97b66", "#8fb399"];
const CONFETTI_COUNT = 28;

/**
 * Ensures the Temporal API is available, loading the polyfill on browsers
 * that do not support it natively. Returns null if offline/unavailable.
 */
async function resolveTemporal() {
  if (typeof globalThis.Temporal !== "undefined") {
    return globalThis.Temporal;
  }

  try {
    const module = await import("https://esm.sh/temporal-polyfill");
    globalThis.Temporal = module.Temporal;
    return module.Temporal;
  } catch {
    return null;
  }
}

/**
 * Computes the elapsed calendar days from an ISO date string (YYYY-MM-DD)
 * to today in the target time zone.
 *
 * @param {string} startIsoDate
 * @param {typeof Temporal | null} temporal
 * @returns {number}
 */
function calculateElapsedDays(startIsoDate, temporal) {
  if (temporal) {
    const today = temporal.Now.plainDateISO(CARD_TIME_ZONE);
    const startDate = temporal.PlainDate.from(startIsoDate);
    return today.since(startDate, { largestUnit: "day" }).days;
  }

  // Offline fallback when neither native Temporal nor CDN polyfill is available
  const [year, month, day] = startIsoDate.split("-").map(Number);
  const startUtc = Date.UTC(year, month - 1, day);
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.floor((todayUtc - startUtc) / (1000 * 60 * 60 * 24));
}

/**
 * Populates all milestone day placeholders in the DOM using textContent.
 */
async function renderMilestoneDays() {
  const temporal = await resolveTemporal();

  for (const [key, isoDate] of Object.entries(MILESTONE_DATES)) {
    const days = Math.max(0, calculateElapsedDays(isoDate, temporal));
    const formatted = days.toLocaleString("zh-Hant-TW");
    const targets = document.querySelectorAll(`[data-days="${key}"]`);

    targets.forEach((element) => {
      element.textContent = formatted;
    });
  }
}

/**
 * Spawns a brief celebratory confetti shower when the card opens,
 * respecting the user's reduced-motion preference.
 */
function launchConfetti() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const container = document.getElementById("confetti-layer");
  if (prefersReducedMotion || !container) {
    return;
  }

  container.replaceChildren();
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < CONFETTI_COUNT; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    piece.style.animationDelay = `${(Math.random() * 0.45).toFixed(2)}s`;
    piece.style.setProperty("--fall-duration", `${(2.2 + Math.random() * 1.4).toFixed(2)}s`);
    piece.style.setProperty("--drift-x", `${Math.round((Math.random() - 0.5) * 140)}px`);
    piece.style.setProperty("--spin", `${Math.round(360 + Math.random() * 540)}deg`);
    fragment.appendChild(piece);
  }

  container.appendChild(fragment);
  window.setTimeout(() => container.replaceChildren(), 4200);
}

/**
 * Wires up the 3D card open/close interactions, ARIA states, and keyboard support.
 */
function setupCardInteractions() {
  const card = document.getElementById("birthday-card");
  const coverOpenBtn = document.getElementById("cover-open-btn");
  const toggleBtn = document.getElementById("toggle-card-btn");
  const hint = document.getElementById("interaction-hint");

  if (!card || !coverOpenBtn || !toggleBtn) {
    return;
  }

  let hasCelebrated = false;

  const setCardOpen = (isOpen) => {
    card.classList.toggle("is-open", isOpen);
    coverOpenBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.textContent = isOpen ? "闔上卡片" : "翻開卡片";

    if (hint) {
      const isCompactViewport = window.matchMedia("(max-width: 820px)").matches;
      hint.textContent = isOpen
        ? isCompactViewport
          ? "點擊上方按鈕即可闔上卡片"
          : "點擊左側內頁或按鈕即可闔上卡片"
        : "點擊卡片封面即可翻閱";
    }

    if (isOpen && !hasCelebrated) {
      hasCelebrated = true;
      launchConfetti();
    }
  };

  coverOpenBtn.addEventListener("click", () => {
    setCardOpen(true);
  });

  toggleBtn.addEventListener("click", () => {
    const isCurrentlyOpen = card.classList.contains("is-open");
    setCardOpen(!isCurrentlyOpen);
  });

  // Clicking anywhere on the closed cover flips it open
  const frontCover = card.querySelector(".card-front");
  if (frontCover) {
    frontCover.addEventListener("click", (event) => {
      if (event.target.closest("button")) {
        return;
      }
      setCardOpen(true);
    });
  }

  // Clicking the opened left inner page folds the card shut like a physical card
  const insideLeft = card.querySelector(".card-inside-left");
  if (insideLeft) {
    insideLeft.addEventListener("click", () => {
      if (card.classList.contains("is-open")) {
        setCardOpen(false);
      }
    });
  }

  // Allow pressing Escape to fold the card shut
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && card.classList.contains("is-open")) {
      setCardOpen(false);
    }
  });
}

renderMilestoneDays();
setupCardInteractions();
