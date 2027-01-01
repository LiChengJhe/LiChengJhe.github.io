<template>
  <nav class="chapter-nav" aria-label="章節導航">
    <button
      class="chapter-nav__btn"
      type="button"
      :disabled="disablePrevious"
      aria-label="上一章"
      title="上一章 (←)"
      @click="$emit('previous')"
    >
      <span class="mdi mdi-arrow-left" aria-hidden="true"></span>
    </button>

    <button
      class="chapter-nav__btn chapter-nav__btn--primary"
      type="button"
      :disabled="disableNext"
      aria-label="下一章"
      title="下一章 (→)"
      @click="$emit('next')"
    >
      <span class="mdi mdi-arrow-right" aria-hidden="true"></span>
    </button>

    <span class="chapter-nav__divider" aria-hidden="true"></span>

    <button
      class="chapter-nav__btn"
      type="button"
      :disabled="disableHome"
      aria-label="回到旅程起點"
      title="回到旅程起點"
      @click="$emit('home')"
    >
      <span class="mdi mdi-home-heart" aria-hidden="true"></span>
    </button>

    <button
      v-if="isAutoPlayable"
      class="chapter-nav__btn chapter-nav__btn--playback"
      type="button"
      :aria-label="isPaused ? '繼續自動播放' : '暫停自動播放'"
      :title="isPaused ? '繼續自動播放 (Space)' : '暫停自動播放 (Space)'"
      @click="$emit('toggle-pause')"
    >
      <span :class="['mdi', isPaused ? 'mdi-play' : 'mdi-pause']" aria-hidden="true"></span>
    </button>
  </nav>
</template>

<script setup>
defineProps({
  disablePrevious: {
    type: Boolean,
    default: false
  },
  disableNext: {
    type: Boolean,
    default: false
  },
  disableHome: {
    type: Boolean,
    default: false
  },
  isAutoPlayable: {
    type: Boolean,
    default: false
  },
  isPaused: {
    type: Boolean,
    default: false
  }
});

defineEmits(['previous', 'next', 'home', 'toggle-pause']);
</script>

<style scoped>
.chapter-nav {
  --nav-btn-size: 44px;
  margin: 0 auto;
  width: fit-content;
  max-width: 100%;
  padding: 0.42rem 0.56rem;
  border-radius: var(--radius-pill);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  background: var(--surface-paper-strong);
  border: 1px solid var(--border-subtle);
  box-shadow:
    var(--shadow-soft),
    inset 0 1px 0 var(--border-highlight);
  backdrop-filter: blur(10px);
}

.chapter-nav__divider {
  width: 1px;
  height: 22px;
  background: var(--border-subtle);
  margin-inline: 0.1rem;
}

.chapter-nav__btn {
  width: var(--nav-btn-size);
  height: var(--nav-btn-size);
  flex-shrink: 0;
  border: 1px solid var(--border-subtle);
  border-radius: 50%;
  background: #fff;
  color: var(--accent-rose-deep);
  font-size: 1.32rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.chapter-nav__btn .mdi {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.chapter-nav__btn:hover:not(:disabled) {
  transform: translateY(-2px);
  background: var(--surface-tint);
  border-color: var(--border-strong);
  box-shadow: 0 8px 18px rgba(158, 49, 86, 0.16);
}

.chapter-nav__btn:active:not(:disabled) {
  transform: translateY(0) scale(0.96);
}

.chapter-nav__btn--primary {
  border-color: transparent;
  background: linear-gradient(135deg, var(--accent-rose), var(--accent-rose-deep));
  color: #fff;
  box-shadow: var(--shadow-accent);
}

.chapter-nav__btn--primary:hover:not(:disabled) {
  background: linear-gradient(135deg, #d55680, #ab365d);
  border-color: transparent;
  box-shadow: 0 12px 24px rgba(196, 70, 112, 0.36);
}

.chapter-nav__btn--playback {
  background: var(--surface-tint);
  color: var(--accent-rose-deep);
}

.chapter-nav__btn:disabled {
  opacity: 0.38;
  cursor: not-allowed;
  box-shadow: none;
}

@media (min-width: 960px) {
  .chapter-nav {
    --nav-btn-size: 46px;
    gap: 0.65rem;
    padding: 0.46rem 0.66rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .chapter-nav__btn {
    transition: background-color 0.15s ease, border-color 0.15s ease;
  }

  .chapter-nav__btn:hover:not(:disabled) {
    transform: none;
  }
}
</style>
