import { onBeforeUnmount, ref } from 'vue';

const CONFETTI_PALETTES = [
  'linear-gradient(135deg, #d84a7c, #f48fb1)',
  'linear-gradient(135deg, #f8bbd0, #fce4ec)',
  'linear-gradient(135deg, #c7956d, #f3d6b8)',
  'linear-gradient(135deg, #e77ca0, #f9d5e2)'
];

/**
 * Generates temporary celebratory confetti particles while respecting reduced-motion preferences.
 */
export function useConfetti(count = 64, durationMs = 5600) {
  const pieces = ref([]);
  let clearTimerId = null;

  const clear = () => {
    if (clearTimerId) {
      window.clearTimeout(clearTimerId);
      clearTimerId = null;
    }
    pieces.value = [];
  };

  const launch = () => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    clear();
    const stamp = Date.now();
    pieces.value = Array.from({ length: count }, (_, index) => ({
      id: `${stamp}-${index}`,
      style: {
        left: `${Math.random() * 100}%`,
        background: CONFETTI_PALETTES[index % CONFETTI_PALETTES.length],
        animationDelay: `${(Math.random() * 0.9).toFixed(2)}s`,
        animationDuration: `${(3.6 + Math.random() * 1.8).toFixed(2)}s`,
        '--confetti-drift': `${Math.round(-44 + Math.random() * 88)}px`
      }
    }));

    clearTimerId = window.setTimeout(() => {
      pieces.value = [];
      clearTimerId = null;
    }, durationMs);
  };

  onBeforeUnmount(clear);

  return {
    pieces,
    launch
  };
}
