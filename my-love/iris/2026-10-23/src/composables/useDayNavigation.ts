import { ref } from 'vue'

const activeDayNumber = ref(1)
const NAV_OFFSET_PX = 76

export function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId)
  if (!el) return

  const topPos = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET_PX
  window.scrollTo({
    top: Math.max(0, topPos),
    behavior: 'smooth',
  })
}

export function useDayNavigation() {
  function setActiveDay(dayNumber: number) {
    if (dayNumber >= 1 && dayNumber <= 6) {
      activeDayNumber.value = dayNumber
    }
  }

  function jumpToDay(dayNumber: number) {
    setActiveDay(dayNumber)
    requestAnimationFrame(() => {
      scrollToSection('itinerary')
    })
  }

  function goToNextDay() {
    if (activeDayNumber.value < 6) {
      jumpToDay(activeDayNumber.value + 1)
    }
  }

  function goToPrevDay() {
    if (activeDayNumber.value > 1) {
      jumpToDay(activeDayNumber.value - 1)
    }
  }

  return {
    activeDayNumber,
    setActiveDay,
    jumpToDay,
    goToNextDay,
    goToPrevDay,
  }
}
