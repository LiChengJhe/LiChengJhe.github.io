<template>
  <section id="wishes" class="section-shell wishes" aria-labelledby="wishes-title">
    <article ref="cardRef" class="wish-card">
      <header class="section-header wish-card__header">
        <span class="eyebrow">{{ WISH_CONTENT.eyebrow }}</span>
        <h2 id="wishes-title">{{ WISH_CONTENT.title }}</h2>
        <p>{{ WISH_CONTENT.tagline }}</p>
      </header>

      <p class="wish-card__intro">
        {{ WISH_CONTENT.intro }}
      </p>

      <div class="wish-card__media">
        <div class="wish-card__video-frame">
          <video
            :src="WISH_CONTENT.videoSrc"
            autoplay
            muted
            loop
            playsinline
            controls
            preload="metadata"
          ></video>
          <span class="wish-card__video-hint">{{ WISH_CONTENT.videoHint }}</span>
        </div>
      </div>

      <div class="wish-card__letter" aria-live="polite">
        <p
          v-for="(paragraph, index) in WISH_CONTENT.paragraphs"
          :key="index"
          class="wish-card__paragraph"
          :class="{ 'is-visible': revealedCount > index }"
        >
          {{ paragraph }}
        </p>
      </div>

      <div
        class="wish-card__divider"
        :class="{ 'is-visible': closingVisible }"
        aria-hidden="true"
      ></div>

      <p class="wish-card__closing" :class="{ 'is-visible': closingVisible }">
        —— {{ WISH_CONTENT.closingLine }}
      </p>
    </article>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { WISH_CONTENT } from '../data/wishes';

const cardRef = ref(null);
const revealedCount = ref(0);
const closingVisible = ref(false);

const timers = [];
let observer = null;
let hasStarted = false;

const startRevealSequence = () => {
  if (hasStarted) return;
  hasStarted = true;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    revealedCount.value = WISH_CONTENT.paragraphs.length;
    closingVisible.value = true;
    return;
  }

  const baseDelay = 200;
  const stepDelay = 650;

  WISH_CONTENT.paragraphs.forEach((_, index) => {
    const id = window.setTimeout(() => {
      revealedCount.value = index + 1;
    }, baseDelay + index * stepDelay);
    timers.push(id);
  });

  const closingId = window.setTimeout(() => {
    closingVisible.value = true;
  }, baseDelay + WISH_CONTENT.paragraphs.length * stepDelay + 250);
  timers.push(closingId);
};

onMounted(() => {
  if (!cardRef.value || !('IntersectionObserver' in window)) {
    startRevealSequence();
    return;
  }

  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        startRevealSequence();
        observer?.disconnect();
      }
    },
    { threshold: 0.2 }
  );

  observer.observe(cardRef.value);
});

onBeforeUnmount(() => {
  observer?.disconnect();
  timers.forEach((id) => window.clearTimeout(id));
});
</script>

<style scoped>
.wishes {
  display: flex;
  justify-content: center;
}

.wish-card {
  position: relative;
  z-index: var(--layer-section-content);
  width: min(760px, 100%);
  padding: clamp(2rem, 5vw, 3.6rem);
  border-radius: 30px;
  background: var(--surface-elevated);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-card);
  display: grid;
  gap: 1.75rem;
  text-align: center;
}

.wish-card__header {
  margin-bottom: 0;
}

.wish-card__intro {
  max-width: 52ch;
  margin: 0 auto;
  color: var(--text-muted);
  font-size: 0.96rem;
  line-height: 1.9;
}

.wish-card__media {
  width: min(100%, 460px);
  margin: 0 auto;
}

.wish-card__video-frame {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-card);
  background: #22101d;
}

.wish-card__video-frame video {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.wish-card__video-hint {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 0.28rem 0.75rem;
  border-radius: var(--radius-pill);
  background: rgba(47, 24, 41, 0.72);
  color: #fff;
  font-size: 0.78rem;
  letter-spacing: 0.05em;
  pointer-events: none;
}

.wish-card__letter {
  display: grid;
  gap: 1.15rem;
  max-width: 52ch;
  margin: 0 auto;
}

.wish-card__paragraph {
  font-family: var(--font-serif);
  font-size: clamp(1.04rem, 1.8vw, 1.16rem);
  line-height: 2;
  color: var(--text-dark);
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.wish-card__paragraph.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.wish-card__divider {
  height: 1px;
  width: min(220px, 60%);
  margin: 0 auto;
  background: linear-gradient(90deg, transparent, var(--accent-gold), transparent);
  opacity: 0;
  transform: scaleX(0.4);
  transition: opacity 0.5s ease, transform 0.5s ease;
}

.wish-card__divider.is-visible {
  opacity: 0.85;
  transform: scaleX(1);
}

.wish-card__closing {
  font-family: var(--font-serif);
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--primary-dark);
  opacity: 0;
  transform: translateY(10px);
  transition: opacity 0.55s ease, transform 0.55s ease;
}

.wish-card__closing.is-visible {
  opacity: 1;
  transform: translateY(0);
}
</style>
