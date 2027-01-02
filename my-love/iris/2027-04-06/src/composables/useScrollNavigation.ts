import { onMounted, onUnmounted, ref } from 'vue'
import { NAV_ITEMS } from '@/data/proposalData'

export function useScrollNavigation() {
  const activeSection = ref<string>('top')
  const scrollProgress = ref<number>(0)
  const showBackToTop = ref<boolean>(false)

  let observer: IntersectionObserver | null = null

  const updateScrollMetrics = () => {
    const scrollTop = window.scrollY
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight
    scrollProgress.value =
      docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0
    showBackToTop.value = scrollTop > 480

    if (scrollTop < 260) {
      activeSection.value = 'top'
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  onMounted(() => {
    updateScrollMetrics()
    window.addEventListener('scroll', updateScrollMetrics, { passive: true })

    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0 && visible[0].target.id) {
          activeSection.value = visible[0].target.id
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    )

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    }
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', updateScrollMetrics)
    observer?.disconnect()
  })

  return {
    activeSection,
    scrollProgress,
    showBackToTop,
    scrollToTop,
  }
}
