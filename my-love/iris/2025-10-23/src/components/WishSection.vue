<template>
  <section id="wishes" class="section-shell wishes" aria-labelledby="wishes-title">
    <article ref="cardRef" class="wish-card">
      <SectionHeader
        :eyebrow="WISH_CONTENT.eyebrow"
        :title="WISH_CONTENT.title"
        :subtitle="WISH_CONTENT.tagline"
        heading-id="wishes-title"
        compact
      />

      <p class="wish-card__intro">
        {{ WISH_CONTENT.intro }}
      </p>

      <MediaFilmFrame
        :src="WISH_CONTENT.videoSrc"
        label="生日願望影片"
        :hint="WISH_CONTENT.videoHint"
        max-width="460px"
      />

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
      >
        <span class="wish-card__divider-ornament">✦</span>
      </div>

      <p class="wish-card__closing" :class="{ 'is-visible': closingVisible }">
        —— {{ WISH_CONTENT.closingLine }}
      </p>
    </article>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import SectionHeader from './SectionHeader.vue';
import MediaFilmFrame from './MediaFilmFrame.vue';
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
  const stepDelay = 600;

  WISH_CONTENT.paragraphs.forEach((_, index) => {
    const id = window.setTimeout(() => {
      revealedCount.value = index + 1;
    }, baseDelay + index * stepDelay);
    timers.push(id);
  });

  const closingId = window.setTimeout(() => {
    closingVisible.value = true;
  }, baseDelay + WISH_CONTENT.paragraphs.length * stepDelay + 220);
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
  padding: clamp(2.2rem, 5vw, 3.8rem);
  border-radius: 30px;
  background: linear-gradient(170deg, #ffffff, #fff9fb);
  border: 1px solid var(--border-gold);
  box-shadow: var(--shadow-card);
  display: grid;
  gap: 1.75rem;
  text-align: center;
}

/* Handcrafted stationery inner double-hairline border */
.wish-card::before {
  content: '';
  position: absolute;
  inset: 12px;
  border-radius: 22px;
  border: 1px solid rgba(196, 147, 101, 0.22);
  pointer-events: none;
}

.wish-card__intro {
  max-width: 50ch;
  margin: 0 auto;
  color: var(--text-muted);
  font-size: 0.96rem;
  line-height: 1.9;
}

.wish-card__letter {
  display: grid;
  gap: 1.2rem;
  max-width: 48ch;
  margin: 0.25rem auto 0;
}

.wish-card__paragraph {
  font-family: var(--font-serif);
  font-size: clamp(1.06rem, 1.8vw, 1.18rem);
  line-height: 2.05;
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
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  width: min(240px, 65%);
  margin: 0 auto;
  opacity: 0;
  transform: scaleX(0.5);
  transition: opacity 0.5s ease, transform 0.5s ease;
}

.wish-card__divider::before,
.wish-card__divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--accent-gold));
}

.wish-card__divider::after {
  background: linear-gradient(90deg, var(--accent-gold), transparent);
}

.wish-card__divider-ornament {
  font-size: 0.82rem;
  color: var(--accent-gold);
}

.wish-card__divider.is-visible {
  opacity: 0.9;
  transform: scaleX(1);
}

.wish-card__closing {
  font-family: var(--font-serif);
  font-size: 1.06rem;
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
