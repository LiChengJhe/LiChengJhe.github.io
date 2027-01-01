import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';

const AUTO_PLAYABLE_TYPES = new Set(['scene', 'finale']);
const TEXT_REVEAL_INTERVAL_MS = 360;
const CJK_CHARS_PER_SECOND = 10;
const ENGLISH_WORDS_PER_SECOND = 3.6;
const NUMBER_TOKENS_PER_SECOND = 4.2;
const SYMBOLS_PER_SECOND = 11;
const MIN_DELAY_MS = 2800;
const MAX_DELAY_MS = 12000;
const BUFFER_MS = 600;

/**
 * Estimate comfortable reading time (ms) for a bilingual narrative node.
 */
function estimateReadingDurationMs(node) {
  const text = [node.title, node.subtitle, node.body].filter(Boolean).join('\n');
  const cjkCount = (text.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu) || []).length;
  const englishWordCount = (text.match(/[A-Za-z]+(?:'[A-Za-z]+)*/g) || []).length;
  const numberTokenCount = (text.match(/\d+(?:[.,:/-]\d+)*/g) || []).length;
  const nonSpaceCharCount = text.replace(/\s/g, '').length;
  const latinCharCount = (text.match(/[A-Za-z]/g) || []).length;
  const numberCharCount = (text.match(/\d/g) || []).length;
  const symbolCount = Math.max(0, nonSpaceCharCount - cjkCount - latinCharCount - numberCharCount);

  const readingSeconds =
    cjkCount / CJK_CHARS_PER_SECOND +
    englishWordCount / ENGLISH_WORDS_PER_SECOND +
    numberTokenCount / NUMBER_TOKENS_PER_SECOND +
    symbolCount / SYMBOLS_PER_SECOND;

  return Math.ceil(readingSeconds * 1000);
}

/**
 * Calculate total auto-advance delay combining paragraph reveal time and reading time.
 */
function getAutoAdvanceDelayMs(node) {
  const bodyLineCount = (node.body || '').split('\n').filter(Boolean).length;
  const revealDuration = bodyLineCount * TEXT_REVEAL_INTERVAL_MS;
  const readingDuration = estimateReadingDurationMs(node);
  const totalDelay = revealDuration + readingDuration + BUFFER_MS;
  return Math.min(MAX_DELAY_MS, Math.max(MIN_DELAY_MS, totalDelay));
}

/**
 * Coordinates automatic chapter playback, pause/resume state, and keyboard shortcuts.
 */
export function useAutoPlayback({ currentNode, advance, goBack, canGoPrevious, canGoNext }) {
  const isPaused = ref(false);
  let autoAdvanceTimer = null;

  const isAutoPlayable = computed(() => {
    const node = currentNode.value;
    return AUTO_PLAYABLE_TYPES.has(node.type) && Boolean(node.next);
  });

  const clearTimer = () => {
    if (autoAdvanceTimer !== null) {
      window.clearTimeout(autoAdvanceTimer);
      autoAdvanceTimer = null;
    }
  };

  const scheduleNext = (node) => {
    clearTimer();
    autoAdvanceTimer = window.setTimeout(() => {
      autoAdvanceTimer = null;
      advance();
    }, getAutoAdvanceDelayMs(node));
  };

  const togglePause = () => {
    isPaused.value = !isPaused.value;
    if (!isPaused.value && isAutoPlayable.value) {
      scheduleNext(currentNode.value);
    } else {
      clearTimer();
    }
  };

  const manualAdvance = () => {
    isPaused.value = true;
    clearTimer();
    advance();
  };

  const manualGoBack = () => {
    isPaused.value = true;
    clearTimer();
    goBack();
  };

  const startJourney = () => {
    isPaused.value = false;
    advance();
  };

  const handleKeydown = (event) => {
    if (currentNode.value.type === 'hero') return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    const target = event.target;
    if (target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT', 'A'].includes(target.tagName)) {
      return;
    }

    if (event.key === 'ArrowRight' && canGoNext.value) {
      event.preventDefault();
      manualAdvance();
    } else if (event.key === 'ArrowLeft' && canGoPrevious.value) {
      event.preventDefault();
      manualGoBack();
    } else if (event.key === ' ' && isAutoPlayable.value && !(target instanceof HTMLButtonElement)) {
      event.preventDefault();
      togglePause();
    }
  };

  watch(
    () => currentNode.value,
    (node) => {
      clearTimer();
      if (isPaused.value || !AUTO_PLAYABLE_TYPES.has(node.type) || !node.next) {
        return;
      }
      scheduleNext(node);
    },
    { immediate: true }
  );

  onMounted(() => {
    window.addEventListener('keydown', handleKeydown);
  });

  onBeforeUnmount(() => {
    clearTimer();
    window.removeEventListener('keydown', handleKeydown);
  });

  return {
    isPaused,
    isAutoPlayable,
    togglePause,
    manualAdvance,
    manualGoBack,
    startJourney
  };
}
