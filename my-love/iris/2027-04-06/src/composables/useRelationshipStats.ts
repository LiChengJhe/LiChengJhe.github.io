import { computed } from 'vue'
import { RELATIONSHIP_DATES } from '@/data/proposalData'

function daysBetween(startIso: string, endDate: Date): number {
  const start = new Date(`${startIso}T00:00:00`)
  const diffMs = endDate.getTime() - start.getTime()
  return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)))
}

export function useRelationshipStats() {
  const referenceDate = computed(() => {
    const proposalDay = new Date(`${RELATIONSHIP_DATES.proposalDate}T00:00:00`)
    const today = new Date()
    return today > proposalDay ? today : proposalDay
  })

  const knownDays = computed(() =>
    daysBetween(RELATIONSHIP_DATES.knownSince, referenceDate.value)
  )

  const togetherDays = computed(() =>
    daysBetween(RELATIONSHIP_DATES.togetherSince, referenceDate.value)
  )

  return {
    knownDays,
    togetherDays,
  }
}
