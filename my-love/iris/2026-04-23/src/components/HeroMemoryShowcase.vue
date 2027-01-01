<template>
  <figure class="showcase" aria-label="精選回憶照片輪播">
    <div class="showcase__frame">
      <img
        :class="['showcase__photo', { 'showcase__photo--fading': isTransitioning }]"
        :src="currentPhoto"
        alt="屬於我們的紀念日回憶剪影"
        loading="eager"
        decoding="async"
      />
    </div>

    <figcaption class="showcase__footer">
      <div class="showcase__meta">
        <span class="showcase__count" aria-live="polite">
          <strong>{{ currentNumber }}</strong>
          <span>/ {{ total }}</span>
        </span>
        <p class="showcase__caption">把一路走來的回憶翻開，答案始終都是妳。</p>
      </div>

      <div class="showcase__controls" role="group" aria-label="輪播控制">
        <button
          type="button"
          class="showcase__btn"
          aria-label="上一張精選照片"
          @click="previous"
        >
          <span class="mdi mdi-chevron-left" aria-hidden="true"></span>
        </button>
        <button
          type="button"
          class="showcase__btn"
          :aria-label="isPaused ? '繼續播放照片輪播' : '暫停照片輪播'"
          @click="togglePause"
        >
          <span :class="['mdi', isPaused ? 'mdi-play' : 'mdi-pause']" aria-hidden="true"></span>
        </button>
        <button
          type="button"
          class="showcase__btn"
          aria-label="下一張精選照片"
          @click="next"
        >
          <span class="mdi mdi-chevron-right" aria-hidden="true"></span>
        </button>
      </div>
    </figcaption>

    <div class="showcase__progress" aria-hidden="true">
      <span class="showcase__progress-fill" :style="{ width: `${progressPercent}%` }"></span>
    </div>
  </figure>
</template>

<script setup>
import { usePhotoSlideshow } from '../composables/usePhotoSlideshow';
import { getHighlightPhotos } from '../utils/memoryAssets';

const photos = getHighlightPhotos();
const {
  currentPhoto,
  currentNumber,
  total,
  progressPercent,
  isTransitioning,
  isPaused,
  next,
  previous,
  togglePause
} = usePhotoSlideshow(photos);
</script>

<style scoped>
.showcase {
  display: grid;
  gap: 0.85rem;
  width: 100%;
  align-self: start;
}

.showcase__frame {
  position: relative;
  width: 100%;
  padding: 0.55rem;
  border-radius: var(--radius-md);
  background: var(--surface-paper-strong);
  border: 1px solid var(--border-subtle);
  box-shadow:
    0 18px 40px rgba(96, 46, 66, 0.14),
    inset 0 1px 0 var(--border-highlight);
  overflow: hidden;
}

.showcase__photo {
  width: 100%;
  max-height: 460px;
  object-fit: cover;
  border-radius: calc(var(--radius-md) - 7px);
  opacity: 1;
  transform: scale(1);
  transition: opacity 0.38s ease, transform 0.38s ease;
}

.showcase__photo--fading {
  opacity: 0;
  transform: scale(0.985);
}

@media (prefers-reduced-motion: reduce) {
  .showcase__photo {
    transition: none;
  }
}

.showcase__footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding-inline: 0.15rem;
}

.showcase__meta {
  display: grid;
  gap: 0.2rem;
  min-width: 0;
}

.showcase__count {
  display: inline-flex;
  align-items: baseline;
  gap: 0.2rem;
  font-family: var(--font-display);
  font-variant-numeric: tabular-nums;
  color: var(--ink-muted);
  font-size: 0.92rem;
}

.showcase__count strong {
  color: var(--accent-rose-deep);
  font-size: 1.08rem;
  font-weight: 600;
}

.showcase__caption {
  font-size: 0.88rem;
  line-height: 1.55;
  color: var(--ink-secondary);
}

.showcase__controls {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  flex-shrink: 0;
}

.showcase__btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--border-subtle);
  background: var(--surface-paper-strong);
  color: var(--accent-rose-deep);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 1.1rem;
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.showcase__btn:hover {
  background: var(--surface-tint);
  border-color: var(--border-strong);
  transform: translateY(-1px);
}

.showcase__btn:active {
  transform: translateY(0);
}

.showcase__progress {
  width: 100%;
  height: 4px;
  border-radius: var(--radius-pill);
  background: rgba(226, 179, 196, 0.38);
  overflow: hidden;
}

.showcase__progress-fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--accent-rose-soft), var(--accent-rose));
  transition: width 0.4s ease;
}

@media (max-width: 520px) {
  .showcase__footer {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
