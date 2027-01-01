<template>
  <header class="journey-header">
    <div class="journey-header__card">
      <div class="journey-header__top">
        <p class="journey-header__eyebrow">Anniversary · 2026/04/23</p>
        <h1 class="journey-header__title">櫻花結緣物語</h1>
      </div>

      <div class="journey-progress-section">
        <div class="journey-progress-track">
          <div
            class="journey-progress__pair"
            :style="{ left: `${runnerPercent}%` }"
            aria-hidden="true"
          >
            <svg class="journey-progress__pair-svg" viewBox="0 0 64 28" focusable="false">
              <circle cx="18" cy="7" r="3" />
              <line x1="18" y1="10" x2="18" y2="17" />
              <line x1="18" y1="12" x2="25" y2="14" />
              <line x1="18" y1="12" x2="12" y2="14" />
              <line class="journey-progress__leg-a" x1="18" y1="17" x2="14" y2="24" />
              <line class="journey-progress__leg-b" x1="18" y1="17" x2="23" y2="24" />

              <circle cx="36" cy="7" r="3" />
              <line x1="36" y1="10" x2="36" y2="17" />
              <line x1="36" y1="12" x2="29" y2="14" />
              <line x1="36" y1="12" x2="42" y2="14" />
              <line class="journey-progress__leg-b" x1="36" y1="17" x2="32" y2="24" />
              <line class="journey-progress__leg-a" x1="36" y1="17" x2="41" y2="24" />

              <line class="journey-progress__hand-link" x1="25" y1="14" x2="29" y2="14" />
            </svg>
          </div>

          <div
            class="journey-progress"
            role="progressbar"
            aria-label="旅程閱讀進度"
            :aria-valuemin="0"
            :aria-valuemax="100"
            :aria-valuenow="progressPercent"
          >
            <div class="journey-progress__fill" :style="{ width: `${progressPercent}%` }"></div>
          </div>
        </div>

        <div class="journey-header__stats">
          <span class="journey-header__stat">
            已解鎖篇章 <strong>{{ visitedCount }}</strong> / {{ totalNodes }}
          </span>
          <span class="journey-header__dot" aria-hidden="true">·</span>
          <span class="journey-header__stat">
            旅程進度 <strong>{{ progressPercent }}%</strong>
          </span>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  visitedCount: {
    type: Number,
    required: true
  },
  totalNodes: {
    type: Number,
    required: true
  },
  progressPercent: {
    type: Number,
    required: true
  }
});

const runnerPercent = computed(() => Math.min(95, Math.max(5, props.progressPercent)));
</script>

<style scoped>
.journey-header {
  position: relative;
  z-index: var(--layer-section-content);
  max-width: 920px;
  margin: 0 auto clamp(1rem, 2.6vw, 1.75rem);
}

.journey-header__card {
  position: relative;
  text-align: center;
  padding: clamp(1.1rem, 2.6vw, 1.65rem) clamp(1.1rem, 3.6vw, 2.25rem) clamp(1rem, 2.2vw, 1.35rem);
  border-radius: var(--radius-lg);
  background: var(--surface-paper);
  border: 1px solid var(--border-subtle);
  box-shadow:
    var(--shadow-soft),
    inset 0 1px 0 var(--border-highlight);
  backdrop-filter: blur(10px);
}

.journey-header__top {
  display: grid;
  gap: 0.3rem;
  justify-items: center;
}

.journey-header__eyebrow {
  font-family: var(--font-display);
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ink-muted);
}

.journey-header__title {
  font-size: clamp(1.45rem, 1.1rem + 1.8vw, 2.15rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.08em;
  color: var(--accent-rose-deep);
}

.journey-progress-section {
  margin: 0.95rem auto 0;
  width: min(620px, 100%);
  display: grid;
  gap: 0.55rem;
}

.journey-progress-track {
  position: relative;
  padding-top: 0.55rem;
}

.journey-progress {
  width: 100%;
  height: 8px;
  border-radius: var(--radius-pill);
  background: rgba(232, 193, 207, 0.45);
  overflow: hidden;
  box-shadow: inset 0 1px 3px rgba(132, 62, 88, 0.14);
}

.journey-progress__fill {
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--accent-rose-soft), var(--accent-rose));
  transition: width 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
}

.journey-progress__pair {
  position: absolute;
  top: 0;
  transform: translate(-50%, -44%);
  transition: left 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

.journey-progress__pair-svg {
  width: 42px;
  height: 20px;
  overflow: visible;
  fill: none;
  stroke: var(--accent-rose-deep);
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.journey-progress__hand-link {
  stroke: var(--accent-rose);
  stroke-width: 2.1;
}

.journey-progress__leg-a,
.journey-progress__leg-b {
  transform-origin: center;
}

@media (prefers-reduced-motion: no-preference) {
  .journey-progress__pair-svg {
    animation: pairJog 0.68s ease-in-out infinite;
  }

  .journey-progress__leg-a {
    animation: pairLegA 0.52s ease-in-out infinite;
  }

  .journey-progress__leg-b {
    animation: pairLegB 0.52s ease-in-out infinite;
  }
}

.journey-header__stats {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: baseline;
  gap: 0.45rem 0.65rem;
  font-size: 0.85rem;
  color: var(--ink-secondary);
}

.journey-header__stat strong {
  color: var(--accent-rose-deep);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.journey-header__dot {
  color: var(--accent-rose-soft);
}

@media (max-width: 640px) {
  .journey-header__card {
    border-radius: var(--radius-md);
    padding: 0.95rem 1rem 0.9rem;
  }

  .journey-header__eyebrow {
    font-size: 0.78rem;
    letter-spacing: 0.14em;
  }

  .journey-header__stats {
    font-size: 0.8rem;
  }
}

@keyframes pairJog {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-1.2px);
  }
}

@keyframes pairLegA {
  0%,
  100% {
    transform: rotate(8deg);
  }
  50% {
    transform: rotate(-8deg);
  }
}

@keyframes pairLegB {
  0%,
  100% {
    transform: rotate(-8deg);
  }
  50% {
    transform: rotate(8deg);
  }
}
</style>
