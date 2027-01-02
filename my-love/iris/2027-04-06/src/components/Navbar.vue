<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { Heart, Music, VolumeX } from 'lucide-vue-next'
import { NAV_ITEMS } from '@/data/proposalData'

defineProps<{
  isPlaying: boolean
  activeSection: string
  scrollProgress: number
}>()

defineEmits<{
  (e: 'toggle-audio'): void
}>()

const isScrolled = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 36
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="navbar" :class="{ 'is-scrolled': isScrolled }">
    <div
      class="reading-progress"
      :style="{ transform: `scaleX(${scrollProgress / 100})` }"
      aria-hidden="true"
    ></div>

    <div class="container navbar-inner">
      <a href="#top" class="brand" aria-label="回到頂部">
        <Heart class="brand-icon" :size="18" />
        <span class="brand-text">CJ &amp; Iris</span>
        <span class="brand-date">2027.04.06</span>
      </a>

      <nav class="nav-links" aria-label="頁面章節導覽">
        <a
          v-for="item in NAV_ITEMS"
          :key="item.id"
          :href="`#${item.id}`"
          class="nav-link"
          :class="{ 'is-active': activeSection === item.id }"
          :aria-current="activeSection === item.id ? 'location' : undefined"
        >
          {{ item.label }}
        </a>
      </nav>

      <button
        type="button"
        class="audio-toggle"
        :class="{ 'is-playing': isPlaying }"
        :aria-label="isPlaying ? '暫停背景音樂' : '播放背景音樂'"
        :aria-pressed="isPlaying"
        @click="$emit('toggle-audio')"
      >
        <Music v-if="isPlaying" :size="16" />
        <VolumeX v-else :size="16" />
        <span class="audio-label">{{ isPlaying ? '音樂播放中' : '播放旋律' }}</span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  inset-inline: 0;
  z-index: 40;
  padding-block: 1rem;
  transition:
    background-color 0.3s ease,
    box-shadow 0.3s ease,
    padding-block 0.3s ease;
}

.navbar.is-scrolled {
  padding-block: 0.7rem;
  background-color: rgba(253, 250, 246, 0.9);
  backdrop-filter: blur(14px);
  box-shadow: 0 4px 24px rgba(42, 33, 32, 0.06);
  border-bottom: 1px solid var(--color-border);
}

.reading-progress {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2.5px;
  background: linear-gradient(90deg, var(--color-gold), var(--color-rose));
  transform-origin: left center;
  will-change: transform;
  pointer-events: none;
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  color: var(--color-ink);
}

.brand-icon {
  color: var(--color-rose);
  fill: rgba(184, 93, 107, 0.16);
}

.brand-text {
  font-family: var(--font-editorial);
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.brand-date {
  font-family: var(--font-display);
  font-size: 0.78rem;
  letter-spacing: 0.14em;
  color: var(--color-gold);
  padding-left: 0.55rem;
  border-left: 1px solid var(--color-border-strong);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.nav-link {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-ink-soft);
  padding: 0.42rem 0.95rem;
  border-radius: var(--radius-pill);
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}

.nav-link:hover {
  color: var(--color-rose);
  background: rgba(184, 93, 107, 0.07);
}

.nav-link.is-active {
  color: var(--color-rose-deep);
  background: var(--color-rose-soft);
  font-weight: 600;
}

.audio-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.95rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border-strong);
  background: rgba(255, 255, 255, 0.85);
  color: var(--color-ink-soft);
  font-size: 0.84rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease,
    transform 0.2s ease;
}

.audio-toggle:hover {
  border-color: var(--color-rose);
  color: var(--color-rose);
  transform: translateY(-1px);
}

.audio-toggle.is-playing {
  background: var(--color-rose-soft);
  border-color: rgba(184, 93, 107, 0.4);
  color: var(--color-rose-deep);
}

@media (max-width: 820px) {
  .nav-links {
    display: none;
  }
}

@media (max-width: 480px) {
  .brand-date {
    display: none;
  }
  .audio-label {
    display: none;
  }
  .audio-toggle {
    padding: 0.5rem;
  }
}
</style>
