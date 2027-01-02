<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { ArrowDown, Heart, Sparkles } from 'lucide-vue-next'
import { HERO_DATA } from '@/data/proposalData'
import { useRelationshipStats } from '@/composables/useRelationshipStats'

const { knownDays, togetherDays } = useRelationshipStats()
const activePhotoIndex = ref(0)
let timer: number | null = null

onMounted(() => {
  timer = window.setInterval(() => {
    activePhotoIndex.value = (activePhotoIndex.value + 1) % HERO_DATA.photos.length
  }, 5600)
})

onUnmounted(() => {
  if (timer !== null) {
    clearInterval(timer)
  }
})
</script>

<template>
  <section id="top" class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="hero-eyebrow">{{ HERO_DATA.eyebrow }}</p>
        <h1 class="hero-title">{{ HERO_DATA.title }}</h1>
        <p class="hero-english">{{ HERO_DATA.englishSubtitle }}</p>
        <p class="hero-lead">{{ HERO_DATA.lead }}</p>

        <div class="hero-stats" aria-label="相識與相愛天數">
          <div class="stat-item">
            <span class="stat-value">{{ knownDays.toLocaleString() }}</span>
            <span class="stat-label">相識天數 · Since 2023.02.18</span>
          </div>
          <div class="stat-divider" aria-hidden="true"></div>
          <div class="stat-item">
            <span class="stat-value">{{ togetherDays.toLocaleString() }}</span>
            <span class="stat-label">相愛天數 · Since 2023.04.23</span>
          </div>
        </div>

        <div class="hero-actions">
          <a href="#story" class="btn-primary">
            <Sparkles :size="17" />
            <span>翻開我們的故事</span>
          </a>
          <a href="#proposal" class="btn-secondary">
            <Heart :size="17" />
            <span>前往求婚時刻</span>
          </a>
        </div>
      </div>

      <div class="hero-visual">
        <div class="photo-frame">
          <div class="photo-stage">
            <img
              v-for="(photo, index) in HERO_DATA.photos"
              :key="photo.src"
              :src="photo.src"
              :alt="photo.alt"
              class="hero-photo"
              :class="{ 'is-active': index === activePhotoIndex }"
              :fetchpriority="index === 0 ? 'high' : 'auto'"
            />
          </div>
          <div class="photo-footer">
            <span class="photo-caption">{{ HERO_DATA.caption }}</span>
            <div class="photo-dots" role="tablist" aria-label="切換封面照片">
              <button
                v-for="(photo, index) in HERO_DATA.photos"
                :key="photo.src"
                type="button"
                class="dot"
                :class="{ 'is-active': index === activePhotoIndex }"
                :aria-label="`顯示第 ${index + 1} 張封面照片`"
                :aria-selected="index === activePhotoIndex"
                @click="activePhotoIndex = index"
              ></button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <a href="#story" class="scroll-cue" aria-label="向下瀏覽我們的故事">
      <span>SCROLL</span>
      <ArrowDown :size="15" />
    </a>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-top: clamp(6rem, 11vw, 7.5rem);
  padding-bottom: clamp(3rem, 6vw, 4.5rem);
  position: relative;
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  align-items: center;
  gap: clamp(2.5rem, 6vw, 5rem);
}

.hero-eyebrow {
  font-family: var(--font-display);
  font-size: 0.92rem;
  font-weight: 500;
  letter-spacing: 0.32em;
  color: var(--color-gold);
  margin: 0 0 1rem;
}

.hero-title {
  font-family: var(--font-serif);
  font-size: clamp(2.4rem, 5.2vw, 3.85rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.04em;
  color: var(--color-ink);
  margin: 0 0 0.65rem;
}

.hero-english {
  font-family: var(--font-editorial);
  font-style: italic;
  font-size: clamp(1.2rem, 2vw, 1.5rem);
  color: var(--color-rose);
  margin: 0 0 1.5rem;
}

.hero-lead {
  font-size: 1.03rem;
  line-height: 1.9;
  color: var(--color-ink-soft);
  margin: 0 0 2rem;
  max-width: 34rem;
}

.hero-stats {
  display: inline-flex;
  align-items: center;
  gap: 1.75rem;
  padding: 1.1rem 1.65rem;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-soft);
  margin-bottom: 2.25rem;
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.stat-value {
  font-family: var(--font-editorial);
  font-size: 1.95rem;
  font-weight: 700;
  line-height: 1.1;
  color: var(--color-rose-deep);
}

.stat-label {
  font-size: 0.78rem;
  color: var(--color-muted);
  letter-spacing: 0.03em;
}

.stat-divider {
  width: 1px;
  height: 2.5rem;
  background: var(--color-border-strong);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
}

.btn-primary,
.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.9rem 1.65rem;
  border-radius: var(--radius-pill);
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    background-color 0.25s ease,
    color 0.25s ease;
}

.btn-primary {
  background: var(--color-rose);
  color: #ffffff;
  box-shadow: 0 10px 26px rgba(184, 93, 107, 0.28);
}

.btn-primary:hover {
  background: var(--color-rose-deep);
  transform: translateY(-2px);
  box-shadow: 0 14px 30px rgba(150, 68, 81, 0.34);
}

.btn-secondary {
  background: var(--color-surface);
  color: var(--color-ink);
  border: 1px solid var(--color-border-strong);
}

.btn-secondary:hover {
  border-color: var(--color-rose);
  color: var(--color-rose);
  transform: translateY(-2px);
}

.hero-visual {
  display: flex;
  justify-content: center;
}

.photo-frame {
  width: min(100%, 440px);
  background: var(--color-surface);
  padding: 1rem 1rem 1.25rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-elevated);
}

.photo-stage {
  position: relative;
  aspect-ratio: 4 / 5;
  border-radius: calc(var(--radius-lg) - 10px);
  overflow: hidden;
  background: var(--color-bg-soft);
}

.hero-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transform: scale(1.03);
  transition:
    opacity 1.1s ease,
    transform 1.4s ease;
}

.hero-photo.is-active {
  opacity: 1;
  transform: scale(1);
}

.photo-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 1rem;
  padding-inline: 0.35rem;
}

.photo-caption {
  font-family: var(--font-serif);
  font-size: 0.9rem;
  color: var(--color-muted);
}

.photo-dots {
  display: flex;
  gap: 0.45rem;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: none;
  padding: 0;
  background: var(--color-border-strong);
  cursor: pointer;
  transition:
    background-color 0.25s ease,
    transform 0.25s ease;
}

.dot.is-active {
  background: var(--color-rose);
  transform: scale(1.25);
}

.scroll-cue {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  margin: 2.5rem auto 0;
  font-family: var(--font-display);
  font-size: 0.72rem;
  letter-spacing: 0.25em;
  color: var(--color-muted);
  transition: color 0.25s ease;
}

.scroll-cue:hover {
  color: var(--color-rose);
}

@media (max-width: 920px) {
  .hero-grid {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero-lead {
    margin-inline: auto;
  }

  .hero-actions {
    justify-content: center;
  }

  .hero-stats {
    margin-inline: auto;
  }
}

@media (max-width: 520px) {
  .hero-stats {
    width: 100%;
    justify-content: space-around;
    gap: 1rem;
    padding: 0.95rem 1rem;
  }
}
</style>
