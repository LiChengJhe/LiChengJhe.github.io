<template>
  <div class="floating-hearts" aria-hidden="true">
    <span
      v-for="heart in hearts"
      :key="heart.id"
      class="floating-hearts__item"
      :style="getStyle(heart)"
    >
      {{ heart.symbol }}
    </span>
  </div>
</template>

<script setup>
import { createParticles } from '../composables/useParticles';

const hearts = createParticles(10, ['♥', '♡', '✦', '❥']);

const getStyle = (heart) => ({
  left: `${heart.left}%`,
  fontSize: `${heart.size}px`,
  animationDelay: `${heart.delay}s`,
  animationDuration: `${heart.duration}s`,
  '--particle-opacity': heart.opacity,
  '--drift': `${heart.drift}px`
});
</script>

<style scoped>
.floating-hearts {
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: var(--layer-app-bg);
}

.floating-hearts__item {
  position: absolute;
  bottom: -8%;
  color: var(--primary);
  opacity: 0;
  text-shadow: 0 4px 16px rgba(216, 74, 124, 0.25);
}

@media (prefers-reduced-motion: no-preference) {
  .floating-hearts__item {
    animation-name: floatPetalUp;
    animation-timing-function: ease-in-out;
    animation-iteration-count: infinite;
    will-change: transform, opacity;
  }
}
</style>
