<template>
  <div class="page" :data-node="currentNode.id" :data-perf="perfMode">
    <FloatingPetalsFX />

    <JourneyHeader
      :visited-count="visitedCount"
      :total-nodes="totalNodes"
      :progress-percent="progressPercent"
    />

    <main class="page__main">
      <AnniversaryLetter
        v-if="currentNode.type === 'hero'"
        @start-journey="startJourney"
      />
      <template v-else>
        <ChapterNavigator
          :disable-previous="!canGoPrevious"
          :disable-next="!canGoNext"
          :disable-home="!canGoHome"
          :is-auto-playable="isAutoPlayable"
          :is-paused="isPaused"
          @previous="manualGoBack"
          @next="manualAdvance"
          @home="goHome"
          @toggle-pause="togglePause"
        />
        <Transition name="chapter-fade" mode="out-in">
          <NarrativeNode
            :key="currentNode.id"
            :node="currentNode"
            :keep-focus-during-playback="!isPaused"
          />
        </Transition>
      </template>
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import AnniversaryLetter from './components/AnniversaryLetter.vue';
import ChapterNavigator from './components/ChapterNavigator.vue';
import FloatingPetalsFX from './components/FloatingPetalsFX.vue';
import JourneyHeader from './components/JourneyHeader.vue';
import NarrativeNode from './components/NarrativeNode.vue';
import { useAutoPlayback } from './composables/useAutoPlayback';
import { useNarrativeGraph } from './composables/useNarrativeGraph';
import { storyGraph } from './data/storyGraph';

const {
  currentNode,
  visitedCount: visitedNodeCount,
  advance,
  goBack,
  goHome,
  perfMode,
  canGoBack
} = useNarrativeGraph();

const totalNodes = computed(() => Math.max(1, Object.keys(storyGraph).length - 1));
const visitedCount = computed(() => Math.max(0, visitedNodeCount.value - 1));
const progressPercent = computed(() => Math.round((visitedCount.value / totalNodes.value) * 100));

const canGoPrevious = computed(() => canGoBack.value);
const canGoNext = computed(() => Boolean(currentNode.value.next));
const canGoHome = computed(() => currentNode.value.id !== 'hero-opening');

const {
  isPaused,
  isAutoPlayable,
  togglePause,
  manualAdvance,
  manualGoBack,
  startJourney
} = useAutoPlayback({
  currentNode,
  advance,
  goBack,
  canGoPrevious,
  canGoNext
});
</script>

<style scoped>
.page {
  min-height: 100dvh;
  position: relative;
  padding: clamp(1rem, 2.8vw, 2rem) clamp(0.9rem, 4.5vw, 3.2rem) clamp(3.5rem, 6vw, 5.5rem);
}

.page__main {
  position: relative;
  z-index: var(--layer-section-content);
  display: flex;
  flex-direction: column;
  gap: clamp(0.95rem, 2.2vw, 1.5rem);
}

.chapter-fade-enter-active,
.chapter-fade-leave-active {
  transition: opacity 0.28s ease, transform 0.28s ease;
}

.chapter-fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.chapter-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (prefers-reduced-motion: reduce) {
  .chapter-fade-enter-active,
  .chapter-fade-leave-active {
    transition: none;
  }
}
</style>
