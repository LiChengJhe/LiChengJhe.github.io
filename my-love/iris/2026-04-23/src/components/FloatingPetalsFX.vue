<template>
  <div class="petals" aria-hidden="true">
    <svg
      v-for="petal in petals"
      :key="petal.id"
      class="petal"
      :style="petal.style"
      viewBox="0 0 24 24"
      focusable="false"
    >
      <path
        d="M12 2C8.4 6.2 6.2 10.6 7.4 15.2C8.3 18.6 10.8 21.1 12 22C13.2 21.1 15.7 18.6 16.6 15.2C17.8 10.6 15.6 6.2 12 2Z"
      />
    </svg>
  </div>
</template>

<script setup>
const isLowEndDevice =
  typeof window !== 'undefined' && (window.navigator.hardwareConcurrency || 4) < 4;

const petalCount = isLowEndDevice ? 10 : 18;

const PETAL_COLORS = [
  'rgba(244, 179, 200, 0.62)',
  'rgba(250, 201, 217, 0.56)',
  'rgba(238, 158, 185, 0.48)'
];

const petals = Array.from({ length: petalCount }, (_, id) => {
  const left = (id * 100) / petalCount + ((id * 17) % 7) - 3;
  const delay = (id * 1.15) % 14;
  const duration = 11 + ((id * 2.3) % 8);
  const drift = -36 + ((id * 29) % 72);
  const size = 12 + ((id * 5) % 10);

  return {
    id,
    style: {
      left: `${Math.max(2, Math.min(98, left))}%`,
      width: `${size}px`,
      height: `${size}px`,
      fill: PETAL_COLORS[id % PETAL_COLORS.length],
      animationDelay: `${delay}s`,
      animationDuration: `${duration}s`,
      '--drift': `${drift}px`
    }
  };
});
</script>

<style scoped>
.petals {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: var(--layer-app-bg);
  overflow: hidden;
  display: none;
}

@media (prefers-reduced-motion: no-preference) {
  .petals {
    display: block;
  }

  .petal {
    position: absolute;
    top: -6%;
    opacity: 0;
    animation-name: petalFall;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
    will-change: transform, opacity;
  }
}

@keyframes petalFall {
  0% {
    transform: translate3d(0, -6vh, 0) rotate(0deg);
    opacity: 0;
  }
  12% {
    opacity: 0.85;
  }
  85% {
    opacity: 0.65;
  }
  100% {
    transform: translate3d(var(--drift), 108vh, 0) rotate(280deg);
    opacity: 0;
  }
}
</style>
