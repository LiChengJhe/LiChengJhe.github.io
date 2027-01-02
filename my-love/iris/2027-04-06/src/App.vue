<script setup lang="ts">
import { computed, ref } from 'vue'
import Navbar from '@/components/Navbar.vue'
import QuickDock from '@/components/QuickDock.vue'
import HeroSection from '@/components/HeroSection.vue'
import StoryTimeline from '@/components/StoryTimeline.vue'
import MemoryGallery from '@/components/MemoryGallery.vue'
import PhotoLightbox from '@/components/PhotoLightbox.vue'
import ProposalLetter from '@/components/ProposalLetter.vue'
import ProposalMoment from '@/components/ProposalMoment.vue'
import FooterSection from '@/components/FooterSection.vue'
import { MEMORIES } from '@/data/proposalData'
import { useAudioPlayer } from '@/composables/useAudioPlayer'
import { useScrollNavigation } from '@/composables/useScrollNavigation'
import type { MemoryItem } from '@/types'

const { isPlaying, toggle: toggleAudio } = useAudioPlayer('./audio/melody.mp3')
const { activeSection, scrollProgress, showBackToTop, scrollToTop } =
  useScrollNavigation()

const activeLightboxList = ref<MemoryItem[]>(MEMORIES)
const selectedMemoryId = ref<string | null>(null)

const selectedIndex = computed(() =>
  selectedMemoryId.value
    ? activeLightboxList.value.findIndex((item) => item.id === selectedMemoryId.value)
    : -1
)

const selectedMemory = computed<MemoryItem | null>(() =>
  selectedIndex.value >= 0 ? activeLightboxList.value[selectedIndex.value] : null
)

const openMemory = (payload: { memory: MemoryItem; list: MemoryItem[] }) => {
  activeLightboxList.value = payload.list
  selectedMemoryId.value = payload.memory.id
}

const closeMemory = () => {
  selectedMemoryId.value = null
}

const showPrev = () => {
  if (selectedIndex.value > 0) {
    selectedMemoryId.value = activeLightboxList.value[selectedIndex.value - 1].id
  }
}

const showNext = () => {
  if (
    selectedIndex.value >= 0 &&
    selectedIndex.value < activeLightboxList.value.length - 1
  ) {
    selectedMemoryId.value = activeLightboxList.value[selectedIndex.value + 1].id
  }
}
</script>

<template>
  <Navbar
    :is-playing="isPlaying"
    :active-section="activeSection"
    :scroll-progress="scrollProgress"
    @toggle-audio="toggleAudio"
  />

  <main>
    <HeroSection />
    <StoryTimeline />
    <MemoryGallery @select-memory="openMemory" />
    <ProposalLetter />
    <ProposalMoment />
  </main>

  <FooterSection />

  <QuickDock
    :active-section="activeSection"
    :show-back-to-top="showBackToTop"
    @scroll-top="scrollToTop"
  />

  <PhotoLightbox
    :memory="selectedMemory"
    :current-index="selectedIndex"
    :total-count="activeLightboxList.length"
    :has-prev="selectedIndex > 0"
    :has-next="
      selectedIndex >= 0 && selectedIndex < activeLightboxList.length - 1
    "
    @close="closeMemory"
    @prev="showPrev"
    @next="showNext"
  />
</template>
