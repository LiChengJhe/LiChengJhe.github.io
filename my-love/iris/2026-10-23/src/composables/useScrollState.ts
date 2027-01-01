import { ref, onMounted, onUnmounted } from 'vue'

export function useScrollState(sectionIds: string[] = ['flight', 'itinerary', 'birthday-card']) {
  const isScrolled = ref(false)
  const activeSection = ref('')

  let observer: IntersectionObserver | null = null

  function handleScroll() {
    isScrolled.value = window.scrollY > 30
    if (window.scrollY < 240) {
      activeSection.value = ''
    }
  }

  onMounted(() => {
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              activeSection.value = `#${entry.target.id}`
            }
          }
        },
        { rootMargin: '-25% 0px -55% 0px', threshold: 0 }
      )

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el) observer.observe(el)
      }
    }
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
    observer?.disconnect()
  })

  return {
    isScrolled,
    activeSection,
  }
}
