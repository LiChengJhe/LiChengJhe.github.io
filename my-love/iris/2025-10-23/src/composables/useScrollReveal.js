import { onBeforeUnmount, onMounted } from 'vue';

/**
 * Observes registered elements and adds `visibleClass` once they enter the viewport.
 * Respects `prefers-reduced-motion: reduce` by revealing elements immediately.
 */
export function useScrollReveal(visibleClass, options = {}) {
  const { threshold = 0.12, rootMargin = '0px 0px -40px 0px' } = options;
  const elements = new Set();
  let observer = null;
  let reduceMotion = false;

  const reveal = (el) => {
    el.classList.add(visibleClass);
  };

  const registerElement = (el) => {
    if (!el || elements.has(el)) return;
    elements.add(el);

    if (reduceMotion) {
      reveal(el);
      return;
    }

    observer?.observe(el);
  };

  onMounted(() => {
    if (typeof window === 'undefined') return;

    reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach(reveal);
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer?.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    elements.forEach((el) => observer.observe(el));
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    observer = null;
    elements.clear();
  });

  return { registerElement };
}
