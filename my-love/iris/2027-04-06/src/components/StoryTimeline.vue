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

      <ol class="timeline-list">
        <li
          v-for="(item, index) in STORY_MILESTONES"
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
.timeline-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(2.25rem, 5vw, 3.75rem);
}

.timeline-item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
  align-items: center;
  gap: clamp(1.75rem, 4vw, 3.25rem);
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: clamp(1.25rem, 3vw, 2rem);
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
  aspect-ratio: 4 / 3;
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
  margin-bottom: 0.75rem;
}

.chapter-tag {
  font-family: var(--font-editorial);
  font-size: 0.92rem;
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
  font-size: clamp(1.3rem, 2.2vw, 1.65rem);
  font-weight: 700;
  line-height: 1.4;
  color: var(--color-ink);
  margin: 0 0 0.85rem;
}

.timeline-desc {
  color: var(--color-ink-soft);
  font-size: 0.98rem;
  line-height: 1.85;
  margin: 0 0 1.15rem;
}

.timeline-quote {
  margin: 0;
  padding: 0.85rem 1.1rem;
  border-left: 2px solid var(--color-gold);
  background: var(--color-surface-tinted);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  font-family: var(--font-serif);
  font-size: 0.95rem;
  color: var(--color-ink-soft);
}

.archive-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-top: 1.1rem;
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--color-rose);
  transition: color 0.2s ease, gap 0.2s ease;
}

.archive-link:hover {
  color: var(--color-rose-deep);
  gap: 0.65rem;
}

@media (max-width: 820px) {
  .timeline-item {
    grid-template-columns: 1fr;
  }

  .timeline-item.is-reversed .timeline-media {
    order: 0;
  }
}
</style>
