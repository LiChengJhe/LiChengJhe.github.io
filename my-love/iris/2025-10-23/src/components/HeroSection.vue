<template>
  <section id="hero" class="section-shell hero" aria-labelledby="hero-title">
    <div class="hero__ambient" aria-hidden="true">
      <span class="hero__glow hero__glow--rose"></span>
      <span class="hero__glow hero__glow--gold"></span>
    </div>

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
                :key="currentPhotoIndex"
                class="hero__photo"
                :src="currentPhoto"
                alt="屬於我們的生日回憶剪影"
              />
            </transition>
          </div>

          <div class="hero__controls">
            <span class="hero__photo-count" aria-live="off">
              {{ currentPhotoIndex + 1 }} / {{ HERO_PHOTOS.length }}
            </span>

            <div class="hero__control-buttons">
              <button
                type="button"
                class="hero__ctrl-btn"
                aria-label="上一張精選照片"
                @click="prevPhoto"
              >
                ←
              </button>
              <button
                type="button"
                class="hero__ctrl-btn"
                :aria-label="isSlideshowPaused ? '繼續自動輪播' : '暫停自動輪播'"
                @click="toggleSlideshow"
              >
                {{ isSlideshowPaused ? '▶' : '❚❚' }}
              </button>
              <button
                type="button"
                class="hero__ctrl-btn"
                aria-label="下一張精選照片"
                @click="nextPhoto"
              >
                →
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
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { HERO_COPY, HERO_DATES, HERO_PHOTOS } from '../data/hero';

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

const PHOTO_INTERVAL_MS = 5000;
const MS_PER_DAY = 1000 * 60 * 60 * 24;

const currentPhotoIndex = ref(0);
const isSlideshowPaused = ref(false);
const now = ref(new Date());

let photoTimerId = null;
let clockTimerId = null;

const currentPhoto = computed(() => HERO_PHOTOS[currentPhotoIndex.value]);

const formatDuration = (fromDate, currentDate) => {
  const totalDays = Math.max(0, Math.floor((currentDate - fromDate) / MS_PER_DAY));
  const years = Math.floor(totalDays / 365);
  const days = totalDays % 365;
  return years > 0 ? `${years} 年 ${days} 天` : `${days} 天`;
};

const knownDuration = computed(() => formatDuration(HERO_DATES.knownSince, now.value));
const togetherDuration = computed(() => formatDuration(HERO_DATES.togetherSince, now.value));

const nextPhoto = () => {
  currentPhotoIndex.value = (currentPhotoIndex.value + 1) % HERO_PHOTOS.length;
};

const prevPhoto = () => {
  currentPhotoIndex.value =
    (currentPhotoIndex.value - 1 + HERO_PHOTOS.length) % HERO_PHOTOS.length;
};

const stopSlideshowTimer = () => {
  if (photoTimerId) {
    window.clearInterval(photoTimerId);
    photoTimerId = null;
  }
};

const startSlideshowTimer = () => {
  stopSlideshowTimer();
  if (isSlideshowPaused.value) return;
  photoTimerId = window.setInterval(nextPhoto, PHOTO_INTERVAL_MS);
};

const toggleSlideshow = () => {
  isSlideshowPaused.value = !isSlideshowPaused.value;
  if (isSlideshowPaused.value) {
    stopSlideshowTimer();
  } else {
    startSlideshowTimer();
  }
};

onMounted(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    isSlideshowPaused.value = true;
  } else {
    startSlideshowTimer();
  }

  clockTimerId = window.setInterval(() => {
    now.value = new Date();
  }, 60_000);
});

onBeforeUnmount(() => {
  stopSlideshowTimer();
  if (clockTimerId) {
    window.clearInterval(clockTimerId);
    clockTimerId = null;
  }
});
</script>

<style scoped>
.hero {
  margin-block-start: clamp(1rem, 2.5vw, 2rem);
}

.hero__ambient {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: var(--layer-section-bg);
}

.hero__glow {
  position: absolute;
  width: clamp(240px, 34vw, 420px);
  height: clamp(240px, 34vw, 420px);
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.55;
}

.hero__glow--rose {
  top: -15%;
  left: -8%;
  background: radial-gradient(circle, rgba(249, 192, 214, 0.72), transparent 70%);
}

.hero__glow--gold {
  bottom: -18%;
  right: -8%;
  background: radial-gradient(circle, rgba(246, 224, 194, 0.62), transparent 70%);
}

.hero__grid {
  position: relative;
  z-index: var(--layer-section-content);
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(280px, 0.85fr);
  gap: clamp(2.2rem, 5vw, 4rem);
  align-items: center;
}

.hero__content {
  display: grid;
  gap: 1.15rem;
  justify-items: start;
}

.hero__intro {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--primary-dark);
  letter-spacing: 0.08em;
}

.hero__title {
  font-size: clamp(2.4rem, 4.8vw, 3.65rem);
  font-weight: 700;
  letter-spacing: 0.01em;
  line-height: 1.12;
  color: var(--text-dark);
}

.hero__metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
  width: 100%;
  max-width: 440px;
}

.hero__metric-card {
  display: grid;
  gap: 0.2rem;
  padding: 0.85rem 1.05rem;
  border-radius: 18px;
  background: var(--surface-elevated);
  border: 1px solid var(--border-subtle);
  box-shadow: 0 8px 20px rgba(82, 34, 62, 0.05);
}

.hero__metric-label {
  font-size: 0.8rem;
  color: var(--text-muted);
  letter-spacing: 0.04em;
}

.hero__metric-value {
  font-family: var(--font-serif);
  font-size: clamp(1.15rem, 2vw, 1.38rem);
  font-weight: 700;
  color: var(--primary);
  letter-spacing: 0.04em;
}

.hero__subtitle {
  color: var(--text-body);
  font-size: 0.98rem;
  line-height: 1.9;
  max-width: 48ch;
}

.hero__signature {
  font-family: var(--font-serif);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--primary-dark);
  letter-spacing: 0.1em;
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
  width: min(100%, 360px);
  padding: 1.15rem;
  border-radius: 30px;
  background: var(--surface-elevated);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-elevated);
  display: grid;
  gap: 0.95rem;
}

.hero__photo-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  border-radius: 22px;
  overflow: hidden;
  background: #f5e6ed;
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
  font-size: 0.9rem;
  letter-spacing: 0.1em;
  color: var(--text-muted);
}

.hero__control-buttons {
  display: flex;
  gap: 0.4rem;
}

.hero__ctrl-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.9);
  color: var(--primary-dark);
  font-size: 0.8rem;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.hero__ctrl-btn:hover,
.hero__ctrl-btn:focus-visible {
  background: var(--primary-soft);
  border-color: var(--primary);
  outline: none;
}

.hero__caption {
  text-align: center;
  font-family: var(--font-serif);
  font-size: 0.96rem;
  color: var(--text-muted);
  letter-spacing: 0.04em;
  padding-bottom: 0.2rem;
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
