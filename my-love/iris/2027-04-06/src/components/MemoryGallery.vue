<script setup lang="ts">
import { computed, ref } from 'vue'
import { Camera, MapPin } from 'lucide-vue-next'
import { MEMORIES } from '@/data/proposalData'
import type { MemoryCategory, MemoryItem } from '@/types'

defineEmits<{
  (e: 'select-memory', memory: MemoryItem): void
}>()

const activeFilter = ref<MemoryCategory>('all')

const filters: { id: MemoryCategory; label: string }[] = [
  { id: 'all', label: '全部回憶' },
  { id: 'daily', label: '初心與日常' },
  { id: 'travel', label: '日本與遠行' },
]

const filteredMemories = computed(() => {
  if (activeFilter.value === 'all') {
    return MEMORIES
  }
  return MEMORIES.filter((item) => item.category === activeFilter.value)
})
</script>

<template>
  <section id="memories" class="section gallery-section">
    <div class="container">
      <div class="section-header">
        <p class="section-eyebrow">Cherished Moments</p>
        <h2 class="section-title">我們珍藏的風景與笑顏</h2>
        <p class="section-subtitle">
          點擊任一張照片放大欣賞，重溫那些只有我們懂的快樂瞬間。
        </p>
        <div class="divider-ornament" aria-hidden="true">
          <Camera :size="14" />
        </div>
      </div>

      <div class="filter-bar" role="tablist" aria-label="篩選回憶分類">
        <button
          v-for="filter in filters"
          :key="filter.id"
          type="button"
          role="tab"
          class="filter-btn"
          :class="{ 'is-active': activeFilter === filter.id }"
          :aria-selected="activeFilter === filter.id"
          @click="activeFilter = filter.id"
        >
          {{ filter.label }}
        </button>
      </div>

      <div class="gallery-grid">
        <article
          v-for="memory in filteredMemories"
          :key="memory.id"
          class="memory-card scroll-reveal"
        >
          <button
            type="button"
            class="memory-trigger"
            :aria-label="`檢視回憶照片：${memory.title}`"
            @click="$emit('select-memory', memory)"
          >
            <div class="memory-image-wrap">
              <img
                :src="memory.image"
                :alt="memory.alt"
                :style="memory.objectPosition ? { objectPosition: memory.objectPosition } : undefined"
                loading="lazy"
              />
            </div>

            <div class="memory-body">
              <div class="memory-meta">
                <span class="memory-location">
                  <MapPin :size="13" />
                  {{ memory.location }}
                </span>
                <span class="memory-date">{{ memory.date }}</span>
              </div>
              <h3 class="memory-title">{{ memory.title }}</h3>
              <p class="memory-caption">{{ memory.caption }}</p>
            </div>
          </button>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.filter-bar {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-bottom: 2.5rem;
}

.filter-btn {
  padding: 0.55rem 1.35rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border-strong);
  background: rgba(255, 255, 255, 0.8);
  color: var(--color-ink-soft);
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease;
}

.filter-btn:hover {
  border-color: var(--color-rose);
  color: var(--color-rose);
}

.filter-btn.is-active {
  background: var(--color-rose);
  border-color: var(--color-rose);
  color: #ffffff;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 1.5rem;
}

.memory-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-soft);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.memory-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-card);
}

.memory-trigger {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  text-align: left;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  color: inherit;
}

.memory-image-wrap {
  aspect-ratio: 4 / 3;
  width: 100%;
  overflow: hidden;
  background: var(--color-bg-soft);
}

.memory-image-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.55s ease;
}

.memory-card:hover .memory-image-wrap img {
  transform: scale(1.04);
}

.memory-body {
  padding: 1.15rem 1.25rem 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.memory-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.78rem;
  color: var(--color-muted);
}

.memory-location {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: var(--color-gold);
  font-weight: 500;
}

.memory-date {
  font-family: var(--font-display);
  letter-spacing: 0.06em;
}

.memory-title {
  font-family: var(--font-serif);
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--color-ink);
  margin: 0;
}

.memory-caption {
  font-size: 0.9rem;
  line-height: 1.7;
  color: var(--color-ink-soft);
  margin: 0;
}
</style>
