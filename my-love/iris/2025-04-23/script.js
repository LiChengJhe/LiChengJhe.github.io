(() => {
  'use strict';

  const ANNIVERSARY_START = { year: 2023, month: 4, day: 23 };
  const MS_PER_DAY = 1000 * 60 * 60 * 24;

  /* ==========================================================================
     1. 交往天數與週年計算
     ========================================================================== */
  function updateAnniversary() {
    const daysEl = document.getElementById('counter-days');
    const milestoneEl = document.getElementById('counter-milestone');
    if (!daysEl || !milestoneEl) return;

    const now = new Date();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startMidnight = new Date(
      ANNIVERSARY_START.year,
      ANNIVERSARY_START.month - 1,
      ANNIVERSARY_START.day
    );

    const days = Math.floor((todayMidnight - startMidnight) / MS_PER_DAY) + 1;

    let years = now.getFullYear() - ANNIVERSARY_START.year;
    const beforeAnniversaryThisYear =
      now.getMonth() < ANNIVERSARY_START.month - 1 ||
      (now.getMonth() === ANNIVERSARY_START.month - 1 && now.getDate() < ANNIVERSARY_START.day);
    if (beforeAnniversaryThisYear) {
      years -= 1;
    }

    const isAnniversaryDay =
      now.getMonth() === ANNIVERSARY_START.month - 1 && now.getDate() === ANNIVERSARY_START.day;

    daysEl.textContent = '';
    daysEl.append('我們已攜手走過第 ');
    const strongDays = document.createElement('strong');
    strongDays.textContent = String(days);
    daysEl.append(strongDays, ' 個晨昏');

    if (isAnniversaryDay && years > 0) {
      milestoneEl.textContent = `今天是屬於我們的第 ${years} 個春天，也是愛情悄然盛開的紀念日。`;
    } else if (years > 0) {
      milestoneEl.textContent = `這段旅程，已悄悄寫下第 ${years} 年的詩行。`;
    } else {
      milestoneEl.textContent = '每一個平凡日子，因妳而閃閃發亮。';
    }
  }

  /* ==========================================================================
     2. 相簿卡片渲染
     ========================================================================== */
  function formatIndex(num) {
    return String(num).padStart(2, '0');
  }

  function createSvgIcon(pathD, size = 16) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('aria-hidden', 'true');

    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', pathD);
    svg.appendChild(path);
    return svg;
  }

  function renderGallery(memories, onOpenLightbox) {
    const grid = document.getElementById('gallery-grid');
    if (!grid || !Array.isArray(memories)) return;

    const fragment = document.createDocumentFragment();

    memories.forEach((memory, index) => {
      const card = document.createElement('article');
      card.className = 'memory-card';

      // 可點擊放大檢視的圖片按鈕
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'memory-photo-trigger';
      trigger.setAttribute('aria-label', `放大檢視「${memory.title}」照片`);
      trigger.addEventListener('click', () => onOpenLightbox(index));

      const img = document.createElement('img');
      img.src = memory.src;
      img.alt = memory.title;
      img.width = memory.width;
      img.height = memory.height;
      img.decoding = 'async';

      if (memory.objectPosition) {
        img.style.objectPosition = memory.objectPosition;
      }

      // 依 Modern Web Guidance：前 2 張為優先載入，其餘延遲載入且不設 fetchpriority="low"
      if (index < 2) {
        img.setAttribute('fetchpriority', 'high');
      } else {
        img.loading = 'lazy';
      }

      const zoomHint = document.createElement('span');
      zoomHint.className = 'memory-zoom-hint';
      zoomHint.setAttribute('aria-hidden', 'true');
      zoomHint.appendChild(createSvgIcon('M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7', 15));

      trigger.append(img, zoomHint);

      // 文字與相簿連結區域
      const body = document.createElement('div');
      body.className = 'memory-body';

      const meta = document.createElement('div');
      meta.className = 'memory-meta';

      const indexSpan = document.createElement('span');
      indexSpan.className = 'memory-index';
      indexSpan.textContent = formatIndex(index + 1);

      const titleEl = document.createElement('h3');
      titleEl.className = 'memory-title';
      titleEl.textContent = memory.title;

      meta.append(indexSpan, titleEl);

      const captionEl = document.createElement('p');
      captionEl.className = 'memory-caption';
      captionEl.textContent = memory.caption;

      const albumLink = document.createElement('a');
      albumLink.className = 'memory-album-link';
      albumLink.href = memory.albumUrl;
      albumLink.target = '_blank';
      albumLink.rel = 'noopener noreferrer';
      albumLink.append('前往相簿', createSvgIcon('M7 17 17 7M7 7h10v10', 14));

      body.append(meta, captionEl, albumLink);
      card.append(trigger, body);
      fragment.appendChild(card);
    });

    grid.appendChild(fragment);
  }

  /* ==========================================================================
     3. 原生 <dialog> 燈箱（含 top-layer 退場與 Safari light-dismiss 備援）
     ========================================================================== */
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
  }

  async function closeTopLayer(dialog) {
    if (!dialog.open) return;

    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((anim) => anim.finished)),
          new Promise((resolve) => setTimeout(resolve, 600)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }

    dialog.close();
  }

  function initLightbox(memories) {
    const dialog = document.getElementById('lightbox-dialog');
    const imgEl = document.getElementById('lightbox-img');
    const titleEl = document.getElementById('lightbox-title');
    const captionEl = document.getElementById('lightbox-caption');
    const counterEl = document.getElementById('lightbox-counter');
    const albumLinkEl = document.getElementById('lightbox-album-link');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (!dialog || !imgEl || !Array.isArray(memories) || memories.length === 0) {
      return () => {};
    }

    let currentIndex = 0;

    function showMemoryAt(index) {
      currentIndex = (index + memories.length) % memories.length;
      const item = memories[currentIndex];
      imgEl.src = item.src;
      imgEl.alt = item.title;
      titleEl.textContent = item.title;
      captionEl.textContent = item.caption;
      counterEl.textContent = `${formatIndex(currentIndex + 1)} / ${formatIndex(memories.length)}`;
      albumLinkEl.href = item.albumUrl;
    }

    function openAt(index) {
      showMemoryAt(index);
      dialog.removeAttribute('data-closing');
      if (!dialog.open) {
        dialog.showModal();
      }
    }

    closeBtn.addEventListener('click', () => closeTopLayer(dialog));
    prevBtn.addEventListener('click', () => showMemoryAt(currentIndex - 1));
    nextBtn.addEventListener('click', () => showMemoryAt(currentIndex + 1));

    // 攔截 Esc / closedby 關閉請求以套用退場動畫備援
    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeTopLayer(dialog);
    });

    // Safari 尚未支援 closedby="any" 時的 backdrop 點擊關閉備援
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isInsideDialog =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!isInsideDialog) {
          closeTopLayer(dialog);
        }
      });
    }

    // 鍵盤左右鍵切換照片
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showMemoryAt(currentIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showMemoryAt(currentIndex + 1);
      }
    });

    return openAt;
  }

  /* ==========================================================================
     4. 背景飄落愛心動畫（支援 prefers-reduced-motion 與暫停按鈕）
     ========================================================================== */
  function initAmbientHearts() {
    const canvas = document.getElementById('ambient-canvas');
    const toggleBtn = document.getElementById('motion-toggle');
    const toggleLabel = document.getElementById('motion-toggle-label');
    if (!canvas || !toggleBtn || !toggleLabel) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const COLORS = ['#e39aa8', '#efc0c9', '#b8cfb9', '#d8c3a5', '#f3d4da'];
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isRunning = !reducedMotionQuery.matches;
    let rafId = null;
    let hearts = [];

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawHeart(x, y, size, color, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(x, y + size * 0.25);
      ctx.bezierCurveTo(x, y, x - size * 0.5, y, x - size * 0.5, y + size * 0.25);
      ctx.bezierCurveTo(x - size * 0.5, y + size * 0.5, x, y + size * 0.8, x, y + size);
      ctx.bezierCurveTo(x, y + size * 0.8, x + size * 0.5, y + size * 0.5, x + size * 0.5, y + size * 0.25);
      ctx.bezierCurveTo(x + size * 0.5, y, x, y, x, y + size * 0.25);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    }

    function spawnHeart() {
      hearts.push({
        x: Math.random() * window.innerWidth,
        y: window.innerHeight + 20,
        size: 12 + Math.random() * 14,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: 0.45 + Math.random() * 0.35,
        speed: 0.65 + Math.random() * 0.95,
        drift: (Math.random() - 0.5) * 0.7,
      });
    }

    function updateToggleUi() {
      const svg = toggleBtn.querySelector('svg');
      if (isRunning) {
        toggleLabel.textContent = '暫停動畫';
        toggleBtn.setAttribute('aria-label', '暫停背景飄落愛心動畫');
        if (svg) {
          svg.innerHTML =
            '<rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" />';
        }
      } else {
        toggleLabel.textContent = '播放動畫';
        toggleBtn.setAttribute('aria-label', '播放背景飄落愛心動畫');
        if (svg) {
          svg.innerHTML = '<polygon points="6 4 20 12 6 20 6 4" />';
        }
      }
    }

    function tick() {
      if (!isRunning) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = hearts.length - 1; i >= 0; i -= 1) {
        const h = hearts[i];
        h.y -= h.speed;
        h.x += h.drift;
        h.alpha -= 0.0012;
        drawHeart(h.x, h.y, h.size, h.color, Math.max(h.alpha, 0));
        if (h.y < -30 || h.alpha <= 0) {
          hearts.splice(i, 1);
        }
      }

      if (hearts.length < 22 && Math.random() < 0.25) {
        spawnHeart();
      }

      rafId = requestAnimationFrame(tick);
    }

    function setRunning(nextRunning) {
      isRunning = nextRunning;
      updateToggleUi();
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (isRunning) {
        tick();
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }

    toggleBtn.addEventListener('click', () => setRunning(!isRunning));
    window.addEventListener('resize', resizeCanvas);
    reducedMotionQuery.addEventListener('change', (event) => {
      setRunning(!event.matches);
    });

    resizeCanvas();
    setRunning(isRunning);
  }

  /* ==========================================================================
     初始化
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    const memories = window.MEMORIES || [];
    updateAnniversary();
    setInterval(updateAnniversary, 1000 * 60 * 10);

    const openLightbox = initLightbox(memories);
    renderGallery(memories, openLightbox);
    initAmbientHearts();
  });
})();
