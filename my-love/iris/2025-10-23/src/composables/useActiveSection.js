import { onBeforeUnmount, onMounted, ref } from 'vue';

/**
 * Tracks which section ID is currently most visible in the viewport
 * so navigation links can reflect reading progress cleanly.
 */
export function useActiveSection(sectionIds) {
  const activeId = ref(sectionIds[0] ?? '');
  let observer = null;

  onMounted(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const visibleRatios = new Map();

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestId = activeId.value;
        let bestRatio = 0;

        for (const id of sectionIds) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestRatio > 0) {
          activeId.value = bestId;
        }
      },
      {
        rootMargin: '-18% 0px -48% 0px',
        threshold: [0, 0.15, 0.35, 0.6]
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    observer = null;
  });

  return { activeId };
}
