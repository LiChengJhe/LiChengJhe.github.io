import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

const DEFAULT_INTERVAL_MS = 5000;
const TRANSITION_DURATION_MS = 380;

/**
 * Manages an accessible photo slideshow with pause/play, manual navigation,
 * and smooth cross-fade timing that respects prefers-reduced-motion.
 */
export function usePhotoSlideshow(photos, { intervalMs = DEFAULT_INTERVAL_MS } = {}) {
  const currentIndex = ref(0);
  const isTransitioning = ref(false);
  const isPaused = ref(false);

  let intervalId = null;
  let swapTimeoutId = null;

  const total = computed(() => photos.length || 1);
  const currentNumber = computed(() => (photos.length ? currentIndex.value + 1 : 0));
  const currentPhoto = computed(() => photos[currentIndex.value] || '');
  const progressPercent = computed(() => {
    if (!photos.length) return 0;
    return Math.round(((currentIndex.value + 1) / photos.length) * 100);
  });

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

  const clearTimers = () => {
    if (intervalId !== null) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
    if (swapTimeoutId !== null) {
      window.clearTimeout(swapTimeoutId);
      swapTimeoutId = null;
    }
  };

  const goToIndex = (nextIndex) => {
    if (photos.length < 2) return;

    const normalized = ((nextIndex % photos.length) + photos.length) % photos.length;
    if (normalized === currentIndex.value) return;

    if (swapTimeoutId !== null) {
      window.clearTimeout(swapTimeoutId);
      swapTimeoutId = null;
    }

    if (prefersReducedMotion()) {
      currentIndex.value = normalized;
      isTransitioning.value = false;
      return;
    }

    isTransitioning.value = true;
    swapTimeoutId = window.setTimeout(() => {
      currentIndex.value = normalized;
      swapTimeoutId = null;
      window.requestAnimationFrame(() => {
        isTransitioning.value = false;
      });
    }, TRANSITION_DURATION_MS);
  };

  const startTimer = () => {
    if (intervalId !== null || photos.length < 2 || isPaused.value) return;
    intervalId = window.setInterval(() => {
      goToIndex(currentIndex.value + 1);
    }, intervalMs);
  };

  const restartTimer = () => {
    if (intervalId !== null) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
    startTimer();
  };

  const next = () => {
    goToIndex(currentIndex.value + 1);
    restartTimer();
  };

  const previous = () => {
    goToIndex(currentIndex.value - 1);
    restartTimer();
  };

  const togglePause = () => {
    isPaused.value = !isPaused.value;
    if (isPaused.value) {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    } else {
      startTimer();
    }
  };

  onMounted(() => {
    if (prefersReducedMotion()) {
      isPaused.value = true;
      return;
    }
    startTimer();
  });

  onBeforeUnmount(() => {
    clearTimers();
  });

  return {
    currentPhoto,
    currentNumber,
    total,
    progressPercent,
    isTransitioning,
    isPaused,
    next,
    previous,
    togglePause
  };
}
