<script setup lang="ts">
import { ExternalLink, Heart } from 'lucide-vue-next'
import { STORY_MILESTONES } from '@/data/proposalData'
</script>

<template>
  <section id="story" class="section story-section">
    <div class="container">
      <div class="section-header">
        <p class="section-eyebrow">Our Journey · 2023 — 2027</p>
        <h2 class="section-title">我們走過的每一個章節</h2>
        <p class="section-subtitle">
          從日本的一則訊息開始，一千多個日子裡的每一次牽手，都是今天最溫柔的伏筆。
        </p>
        <div class="divider-ornament" aria-hidden="true">
          <Heart :size="14" />
        </div>
      </div>

      <!-- Quick chapter jump bar -->
      <nav class="chapter-jump-bar" aria-label="快速跳轉故事章節">
        <a
          v-for="(item, idx) in STORY_MILESTONES"
          :key="item.id"
          :href="`#chapter-${item.id}`"
          class="chapter-pill"
          :class="{ 'is-finale': item.id === 'proposal-day' }"
        >
          <span class="pill-index">0{{ idx + 1 }}</span>
          <span class="pill-date">{{ item.date }}</span>
        </a>
      </nav>

      <ol class="timeline-list">
        <li
          v-for="(item, index) in STORY_MILESTONES"
          :id="`chapter-${item.id}`"
          :key="item.id"
          class="timeline-item scroll-reveal"
          :class="{ 'is-reversed': index % 2 === 1, 'is-finale': item.id === 'proposal-day' }"
        >
          <div class="timeline-media">
            <img
              :src="item.image"
              :alt="item.imageAlt"
              :style="item.imagePosition ? { objectPosition: item.imagePosition } : undefined"
              loading="lazy"
            />
          </div>

          <div class="timeline-content">
            <div class="timeline-meta">
              <span class="chapter-tag">{{ item.chapter }}</span>
              <span class="date-tag">{{ item.date }}</span>
            </div>
            <h3 class="timeline-title">{{ item.title }}</h3>
            <p class="timeline-desc">{{ item.description }}</p>
            <blockquote class="timeline-quote">{{ item.quote }}</blockquote>

            <a
              v-if="item.archiveUrl"
              :href="item.archiveUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="archive-link"
            >
              <span>{{ item.archiveLabel }}</span>
              <ExternalLink :size="14" />
            </a>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.chapter-jump-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2.25rem;
}

.chapter-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.42rem 0.9rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border-strong);
  background: rgba(255, 255, 255, 0.85);
  font-size: 0.82rem;
  color: var(--color-ink-soft);
  white-space: nowrap;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.chapter-pill:hover {
  border-color: var(--color-rose);
  color: var(--color-rose-deep);
  background: var(--color-rose-soft);
  transform: translateY(-1px);
}

.chapter-pill.is-finale {
  background: var(--color-rose);
  border-color: var(--color-rose);
  color: #ffffff;
}

.chapter-pill.is-finale .pill-index {
  color: rgba(255, 255, 255, 0.85);
}

.pill-index {
  font-family: var(--font-editorial);
  font-weight: 700;
  color: var(--color-gold);
}

.pill-date {
  font-family: var(--font-display);
  letter-spacing: 0.04em;
}

.timeline-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(1.75rem, 3.8vw, 2.75rem);
}

.timeline-item {
  scroll-margin-top: 5.75rem;
  display: grid;
  grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.12fr);
  align-items: center;
  gap: clamp(1.5rem, 3.5vw, 2.75rem);
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: clamp(1.1rem, 2.6vw, 1.65rem);
  box-shadow: var(--shadow-soft);
}

.timeline-item.is-reversed .timeline-media {
  order: 2;
}

.timeline-item.is-finale {
  background: linear-gradient(135deg, #fffdf9 0%, #fcf1ee 100%);
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-card);
}

.timeline-media {
  aspect-ratio: 16 / 10;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--color-bg-soft);
}

.timeline-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.timeline-item:hover .timeline-media img {
  transform: scale(1.03);
}

.timeline-content {
  padding-inline: 0.25rem;
}

.timeline-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.6rem;
}

.chapter-tag {
  font-family: var(--font-editorial);
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-rose);
}

.date-tag {
  font-family: var(--font-display);
  font-size: 0.82rem;
  letter-spacing: 0.1em;
  color: var(--color-gold);
  padding-left: 0.75rem;
  border-left: 1px solid var(--color-border-strong);
}

.timeline-title {
  font-family: var(--font-serif);
  font-size: clamp(1.22rem, 2.1vw, 1.52rem);
  font-weight: 700;
  line-height: 1.38;
  color: var(--color-ink);
  margin: 0 0 0.7rem;
}

.timeline-desc {
  color: var(--color-ink-soft);
  font-size: 0.95rem;
  line-height: 1.8;
  margin: 0 0 1rem;
}

.timeline-quote {
  margin: 0;
  padding: 0.75rem 1rem;
  border-left: 2px solid var(--color-gold);
  background: var(--color-surface-tinted);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  font-family: var(--font-serif);
  font-size: 0.92rem;
  color: var(--color-ink-soft);
}

.archive-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-top: 0.95rem;
  font-size: 0.86rem;
  font-weight: 500;
  color: var(--color-rose);
  transition: color 0.2s ease, gap 0.2s ease;
}

.archive-link:hover {
  color: var(--color-rose-deep);
  gap: 0.65rem;
}

@media (max-width: 820px) {
  .chapter-jump-bar {
    justify-content: flex-start;
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 0.35rem;
    scrollbar-width: none;
  }

  .chapter-jump-bar::-webkit-scrollbar {
    display: none;
  }

  .timeline-item {
    grid-template-columns: 1fr;
  }

  .timeline-item.is-reversed .timeline-media {
    order: 0;
  }
}
</style>
