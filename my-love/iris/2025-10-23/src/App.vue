<template>
  <div class="page">
    <FloatingHearts />
    <FloatingNav :is-playing="isPlaying" @toggle-audio="toggleAudio" />

    <main class="page__main">
      <HeroSection
        nickname="鮭魚子"
        signature="存摺子"
        :is-playing="isPlaying"
        @start-journey="scrollToTimeline"
        @toggle-audio="toggleAudio"
      />

      <div ref="timelineAnchor">
        <LoveTimeline />
      </div>

      <MemoryGallery />

      <WishSection />

      <ProposalInteractive />
    </main>

    <footer class="page__footer">
      <span class="page__footer-ornament" aria-hidden="true">✦</span>
      <p>Made with love for 鮭魚子 · 2025.10.23</p>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import FloatingHearts from './components/FloatingHearts.vue';
import FloatingNav from './components/FloatingNav.vue';
import HeroSection from './components/HeroSection.vue';
import LoveTimeline from './components/LoveTimeline.vue';
import MemoryGallery from './components/MemoryGallery.vue';
import WishSection from './components/WishSection.vue';
import ProposalInteractive from './components/ProposalInteractive.vue';
import { useAudioPlayer } from './composables/useAudioPlayer';
import melodySrc from './assets/audio/melody.mp3';

const timelineAnchor = ref(null);
const { isPlaying, toggle: toggleAudio } = useAudioPlayer(melodySrc);

const scrollToTimeline = () => {
  timelineAnchor.value?.scrollIntoView({ behavior: 'smooth' });
};
</script>

<style scoped>
.page {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.page__main {
  position: relative;
  z-index: var(--layer-section-content);
  width: min(1160px, 100%);
  margin: 0 auto;
  padding: clamp(1rem, 2.5vw, 1.8rem) clamp(1rem, 3vw, 2rem) clamp(3rem, 6vw, 4.8rem);
  display: grid;
  gap: clamp(2.5rem, 5vw, 4.4rem);
}

.page__footer {
  position: relative;
  z-index: var(--layer-section-content);
  display: grid;
  justify-items: center;
  gap: 0.45rem;
  text-align: center;
  padding: 0 1.5rem 2.8rem;
  font-family: var(--font-serif);
  font-size: 0.94rem;
  letter-spacing: 0.16em;
  color: var(--text-muted);
}

.page__footer-ornament {
  font-size: 0.8rem;
  color: var(--accent-gold);
}
</style>
