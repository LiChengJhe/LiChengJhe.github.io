<template>
  <article
    ref="nodeRoot"
    class="node"
    :class="`node--${node.type}`"
    tabindex="-1"
  >
    <div class="node__layout" :class="{ 'node__layout--with-media': Boolean(node.memory) }">
      <div class="node__main">
        <header class="node__header">
          <p class="node__eyebrow">{{ chapterLabel }}</p>
          <h2 class="node__title">{{ node.title }}</h2>
          <p v-if="node.subtitle" class="node__subtitle">{{ node.subtitle }}</p>
        </header>

        <div class="node__body-wrap">
          <p
            v-for="(line, index) in lines"
            :key="`${node.id}-line-${index}`"
            class="node__body"
            :class="{ 'node__body--hidden': index >= revealedCount }"
            :aria-hidden="index >= revealedCount"
          >
            {{ line }}
          </p>
        </div>
      </div>

      <MemoryMomentCard v-if="node.memory" :memory="node.memory" />
    </div>
  </article>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';
import MemoryMomentCard from './MemoryMomentCard.vue';

const REVEAL_INTERVAL_MS = 320;

const props = defineProps({
  node: {
    type: Object,
    required: true
  },
  keepFocusDuringPlayback: {
    type: Boolean,
    default: false
  }
});

const chapterLabel = computed(() => {
  if (props.node.type === 'finale') return '最終章 · 給未來的我們';
  if (props.node.type === 'credits') return '後記 · 未完待續';
  return '日式櫻花結緣篇';
});

const lines = computed(() => {
  return (props.node.body || '').split('\n').filter(Boolean);
});

const nodeRoot = ref(null);
const revealedCount = ref(0);
let revealTimer = null;

const clearRevealTimer = () => {
  if (revealTimer !== null) {
    window.clearInterval(revealTimer);
    revealTimer = null;
  }
};

const keepNarrativeNodeInView = () => {
  if (!props.keepFocusDuringPlayback) return;

  const el = nodeRoot.value;
  if (!el) return;

  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  el.focus({ preventScroll: true });
  el.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
    inline: 'nearest'
  });
};

watch(
  () => props.node.id,
  async () => {
    clearRevealTimer();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    if (prefersReducedMotion) {
      revealedCount.value = lines.value.length;
      await nextTick();
      keepNarrativeNodeInView();
      return;
    }

    revealedCount.value = 1;
    await nextTick();
    keepNarrativeNodeInView();

    if (lines.value.length <= 1) return;

    revealTimer = window.setInterval(() => {
      revealedCount.value += 1;
      if (revealedCount.value >= lines.value.length) {
        clearRevealTimer();
      }
    }, REVEAL_INTERVAL_MS);
  },
  { immediate: true }
);

onBeforeUnmount(() => {
  clearRevealTimer();
});
</script>

<style scoped>
.node {
  position: relative;
  max-width: 920px;
  width: 100%;
  margin: 0 auto;
  padding: clamp(1.5rem, 4vw, 2.75rem);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-subtle);
  background: var(--surface-paper);
  box-shadow:
    var(--shadow-elevated),
    inset 0 1px 0 var(--border-highlight);
  backdrop-filter: blur(10px);
}

.node--finale,
.node--credits {
  background: linear-gradient(
    155deg,
    rgba(255, 252, 248, 0.94),
    rgba(254, 241, 245, 0.9)
  );
  border-color: var(--border-strong);
}

.node:focus {
  outline: none;
}

.node__layout {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.node__layout--with-media {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(260px, 0.85fr);
  gap: clamp(1.6rem, 3.8vw, 2.6rem);
  align-items: start;
}

.node__main {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: 100%;
  max-width: 60ch;
}

.node__header {
  display: grid;
  gap: 0.48rem;
  padding-bottom: 1.05rem;
  border-bottom: 1px solid var(--border-subtle);
}

.node__eyebrow {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--accent-rose);
}

.node__title {
  font-family: var(--font-serif);
  font-size: clamp(1.35rem, 1rem + 1.4vw, 1.95rem);
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 0.03em;
  color: var(--ink-primary);
}

.node--finale .node__title,
.node--credits .node__title {
  color: var(--accent-rose-deep);
}

.node__subtitle {
  font-family: var(--font-serif);
  font-size: clamp(0.98rem, 0.94rem + 0.2vw, 1.08rem);
  line-height: 1.68;
  color: var(--ink-secondary);
  text-wrap: pretty;
}

.node__body-wrap {
  display: grid;
  gap: 1.05rem;
  align-content: start;
}

.node__body {
  font-size: clamp(0.97rem, 0.94rem + 0.16vw, 1.04rem);
  line-height: 1.92;
  color: var(--ink-primary);
  text-wrap: pretty;
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.42s ease, transform 0.42s ease;
}

.node__body--hidden {
  opacity: 0;
  transform: translateY(8px);
  pointer-events: none;
}

@media (max-width: 780px) {
  .node {
    border-radius: var(--radius-md);
    padding: 1.35rem 1.15rem;
  }

  .node__layout--with-media {
    grid-template-columns: 1fr;
    gap: 1.6rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .node__body {
    transition: none;
  }
}
</style>
