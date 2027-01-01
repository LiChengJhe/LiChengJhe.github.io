import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

/**
 * Manages an accessible auto-advancing slideshow with manual navigation,
 * pause/resume control, and automatic respect for prefers-reduced-motion.
 */
export function useSlideshow(items, intervalMs = 5000) {
  const currentIndex = ref(0);
  const isPaused = ref(false);
  let timerId = null;

  const currentItem = computed(() => items[currentIndex.value]);

  const stopTimer = () => {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  };

  const startTimer = () => {
    stopTimer();
    if (isPaused.value || items.length <= 1) return;
    timerId = window.setInterval(next, intervalMs);
  };

  const next = () => {
    currentIndex.value = (currentIndex.value + 1) % items.length;
  };

  const prev = () => {
    currentIndex.value = (currentIndex.value - 1 + items.length) % items.length;
  };

  const togglePause = () => {
    isPaused.value = !isPaused.value;
    if (isPaused.value) {
      stopTimer();
    } else {
      startTimer();
    }
  };

  onMounted(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      isPaused.value = true;
    } else {
      startTimer();
    }
  });

  onBeforeUnmount(stopTimer);

  return {
    currentIndex,
    currentItem,
    isPaused,
    next,
    prev,
    togglePause
  };
}
