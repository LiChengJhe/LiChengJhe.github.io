<template>
  <section id="hero" class="section-shell hero" aria-labelledby="hero-title">
    <AmbientGlow />

    <div class="hero__grid">
      <div class="hero__content">
        <span class="eyebrow">{{ HERO_COPY.eyebrow }}</span>

        <p class="hero__intro">親愛的 {{ nickname }}</p>

        <h1 id="hero-title" class="hero__title">
          {{ HERO_COPY.title }}
        </h1>

        <div class="hero__metrics" aria-label="我們的時光紀錄">
          <div class="hero__metric-card">
            <span class="hero__metric-label">我們已經認識</span>
            <strong class="hero__metric-value">{{ knownDuration }}</strong>
          </div>
          <div class="hero__metric-card">
            <span class="hero__metric-label">成為戀人的時間</span>
            <strong class="hero__metric-value">{{ togetherDuration }}</strong>
          </div>
        </div>

        <p class="hero__subtitle">
          <template v-for="(line, index) in HERO_COPY.subtitleLines" :key="index">
            {{ line }}<br v-if="index < HERO_COPY.subtitleLines.length - 1" />
          </template>
        </p>

        <p class="hero__signature">—— 愛妳的 {{ signature }}</p>

        <div class="hero__cta">
          <button type="button" class="btn btn--primary" @click="$emit('start-journey')">
            展開生日旅程
          </button>
          <button type="button" class="btn btn--secondary" @click="$emit('toggle-audio')">
            {{ isPlaying ? '暫停我們的旋律' : '播放我們的旋律' }}
          </button>
        </div>
      </div>

      <div class="hero__visual">
        <figure class="hero__frame">
          <div class="hero__photo-stage">
            <transition name="photo-fade" mode="out-in">
              <img
                :key="currentIndex"
                class="hero__photo"
                :src="currentPhoto"
                alt="屬於我們的生日回憶剪影"
                fetchpriority="high"
              />
            </transition>
          </div>

          <div class="hero__controls">
            <span class="hero__photo-count" aria-live="off">
              {{ String(currentIndex + 1).padStart(2, '0') }} /
              {{ String(HERO_PHOTOS.length).padStart(2, '0') }}
            </span>

            <div class="hero__control-buttons">
              <button
                type="button"
                class="hero__ctrl-btn"
                aria-label="上一張精選照片"
                @click="prev"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                  <path
                    d="M15 6l-6 6 6 6"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                class="hero__ctrl-btn"
                :aria-label="isPaused ? '繼續自動輪播' : '暫停自動輪播'"
                @click="togglePause"
              >
                <svg v-if="isPaused" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
                  <path d="M8 5.5v13l10-6.5z" fill="currentColor" />
                </svg>
                <svg v-else viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
                  <path d="M7 5h3.5v14H7zm6.5 0H17v14h-3.5z" fill="currentColor" />
                </svg>
              </button>
              <button
                type="button"
                class="hero__ctrl-btn"
                aria-label="下一張精選照片"
                @click="next"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                  <path
                    d="M9 6l6 6-6 6"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          <figcaption class="hero__caption">
            {{ HERO_COPY.visualCaption }}
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup>
import AmbientGlow from './AmbientGlow.vue';
import { HERO_COPY, HERO_DATES, HERO_PHOTOS } from '../data/hero';
import { useDateDurations } from '../composables/useDateDurations';
import { useSlideshow } from '../composables/useSlideshow';

defineProps({
  nickname: {
    type: String,
    default: '鮭魚子'
  },
  signature: {
    type: String,
    default: '存摺子'
  },
  isPlaying: {
    type: Boolean,
    default: false
  }
});

defineEmits(['start-journey', 'toggle-audio']);

const { knownDuration, togetherDuration } = useDateDurations(HERO_DATES);
const {
  currentIndex,
  currentItem: currentPhoto,
  isPaused,
  next,
  prev,
  togglePause
} = useSlideshow(HERO_PHOTOS, 5000);
</script>

<style scoped>
.hero {
  margin-block-start: clamp(0.75rem, 2vw, 1.5rem);
}

.hero__grid {
  position: relative;
  z-index: var(--layer-section-content);
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(280px, 0.85fr);
  gap: clamp(2.2rem, 5vw, 4.2rem);
  align-items: center;
}

.hero__content {
  display: grid;
  gap: 1.15rem;
  justify-items: start;
}

.hero__intro {
  font-family: var(--font-serif);
  font-size: 1.16rem;
  font-weight: 600;
  color: var(--primary-dark);
  letter-spacing: 0.1em;
}

.hero__title {
  font-size: clamp(2.45rem, 4.8vw, 3.7rem);
  font-weight: 700;
  letter-spacing: 0.015em;
  line-height: 1.1;
  color: var(--text-dark);
}

.hero__metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
  width: 100%;
  max-width: 450px;
}

.hero__metric-card {
  position: relative;
  display: grid;
  gap: 0.25rem;
  padding: 0.9rem 1.1rem;
  border-radius: 18px;
  background: var(--surface-elevated);
  border: 1px solid var(--border-gold);
  box-shadow: 0 8px 22px rgba(72, 28, 52, 0.05);
}

.hero__metric-label {
  font-size: 0.78rem;
  color: var(--text-muted);
  letter-spacing: 0.06em;
}

.hero__metric-value {
  font-family: var(--font-serif);
  font-size: clamp(1.2rem, 2vw, 1.44rem);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--primary-dark);
  letter-spacing: 0.04em;
}

.hero__subtitle {
  color: var(--text-body);
  font-size: 0.98rem;
  line-height: 1.95;
  max-width: 46ch;
}

.hero__signature {
  font-family: var(--font-serif);
  font-size: 1.06rem;
  font-weight: 600;
  color: var(--primary-dark);
  letter-spacing: 0.12em;
}

.hero__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-top: 0.35rem;
}

.hero__visual {
  display: flex;
  justify-content: center;
}

.hero__frame {
  position: relative;
  width: min(100%, 368px);
  padding: 1.2rem 1.2rem 1.35rem;
  border-radius: 30px;
  background: linear-gradient(160deg, #ffffff, #fff7f9);
  border: 1px solid var(--border-gold);
  box-shadow:
    var(--shadow-elevated),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
  display: grid;
  gap: 0.95rem;
}

.hero__photo-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  border-radius: 20px;
  overflow: hidden;
  background: #f5e6ed;
  box-shadow: inset 0 0 0 1px rgba(43, 22, 35, 0.06);
}

.hero__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.photo-fade-enter-active,
.photo-fade-leave-active {
  transition: opacity 0.45s ease, transform 0.45s ease;
}

.photo-fade-enter-from {
  opacity: 0;
  transform: scale(1.03);
}

.photo-fade-leave-to {
  opacity: 0;
  transform: scale(0.98);
}

.hero__controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-inline: 0.25rem;
}

.hero__photo-count {
  font-family: var(--font-serif);
  font-size: 0.92rem;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.14em;
  color: var(--text-muted);
}

.hero__control-buttons {
  display: flex;
  gap: 0.42rem;
}

.hero__ctrl-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.94);
  color: var(--primary-dark);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease;
}

.hero__ctrl-btn:hover,
.hero__ctrl-btn:focus-visible {
  background: var(--primary-soft);
  border-color: var(--primary);
  transform: translateY(-1px);
  outline: none;
}

.hero__caption {
  text-align: center;
  font-family: var(--font-serif);
  font-size: 0.98rem;
  color: var(--text-muted);
  letter-spacing: 0.05em;
  padding-top: 0.2rem;
  border-top: 1px solid var(--border-subtle);
}

@media (max-width: 900px) {
  .hero__grid {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero__content {
    justify-items: center;
  }

  .hero__cta {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .hero__metrics {
    grid-template-columns: 1fr;
  }
}
</style>
