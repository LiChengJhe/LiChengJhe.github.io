<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  Calendar,
  Camera,
  LayoutGrid,
  MapPin,
  RotateCcw,
  Rows3,
  Tag,
} from 'lucide-vue-next'
import {
  MEMORIES,
  MEMORY_CATEGORY_LABELS,
  MEMORY_YEAR_META,
} from '@/data/proposalData'
import type { MemoryCategory, MemoryItem, MemoryYear } from '@/types'

defineEmits<{
  (e: 'select-memory', payload: { memory: MemoryItem; list: MemoryItem[] }): void
}>()

const activeCategory = ref<MemoryCategory>('all')
const activeYear = ref<MemoryYear>('all')
const viewMode = ref<'compact' | 'detailed'>('compact')

const categoryOptions: { id: MemoryCategory; label: string }[] = [
  { id: 'all', label: '全部主題' },
  { id: 'daily', label: '日常約會' },
  { id: 'celebration', label: '節日慶祝' },
  { id: 'travel', label: '日本旅行' },
]

const yearOptions: { id: MemoryYear; label: string }[] = [
  { id: 'all', label: '全部年份' },
  { id: '2023', label: '2023' },
  { id: '2024', label: '2024' },
  { id: '2025', label: '2025' },
  { id: '2026', label: '2026' },
]

const getCategoryCount = (cat: MemoryCategory) => {
  return MEMORIES.filter((item) => {
    const matchYear = activeYear.value === 'all' || item.year === activeYear.value
    const matchCat = cat === 'all' || item.category === cat
    return matchYear && matchCat
  }).length
}

const getYearCount = (yr: MemoryYear) => {
  return MEMORIES.filter((item) => {
    const matchCat =
      activeCategory.value === 'all' || item.category === activeCategory.value
    const matchYear = yr === 'all' || item.year === yr
    return matchCat && matchYear
  }).length
}

const filteredMemories = computed(() =>
  MEMORIES.filter((item) => {
    const matchCat =
      activeCategory.value === 'all' || item.category === activeCategory.value
    const matchYear = activeYear.value === 'all' || item.year === activeYear.value
    return matchCat && matchYear
  })
)

const groupedMemories = computed(() => {
  const orderedYears: MemoryItem['year'][] = ['2023', '2024', '2025', '2026']
  return orderedYears
    .map((year) => ({
      year,
      meta: MEMORY_YEAR_META[year],
      items: filteredMemories.value.filter((item) => item.year === year),
    }))
    .filter((group) => group.items.length > 0)
})

const hasActiveFilter = computed(
  () => activeCategory.value !== 'all' || activeYear.value !== 'all'
)

const resetFilters = () => {
  activeCategory.value = 'all'
  activeYear.value = 'all'
}
</script>

<template>
  <section id="memories" class="section gallery-section">
    <div class="container">
      <div class="section-header">
        <p class="section-eyebrow">Cherished Moments</p>
        <h2 class="section-title">我們珍藏的風景與笑顏</h2>
        <p class="section-subtitle">
          依年份與主題分類收藏，可切換「相片牆」快速總覽或「詳情卡片」細讀文字，點擊任一張都能放大滑動瀏覽。
        </p>
        <div class="divider-ornament" aria-hidden="true">
          <Camera :size="14" />
        </div>
      </div>

      <!-- Dual-dimension filter panel -->
      <div class="filter-panel" aria-label="回憶分類篩選">
        <div class="filter-row">
          <span class="filter-row-label">
            <Tag :size="14" />
            主題分類
          </span>
          <div class="filter-group" role="tablist" aria-label="依主題篩選">
            <button
              v-for="cat in categoryOptions"
              :key="cat.id"
              type="button"
              role="tab"
              class="filter-btn"
              :class="{ 'is-active': activeCategory === cat.id }"
              :aria-selected="activeCategory === cat.id"
              @click="activeCategory = cat.id"
            >
              <span>{{ cat.label }}</span>
              <span class="filter-count">{{ getCategoryCount(cat.id) }}</span>
            </button>
          </div>
        </div>

        <div class="filter-divider" aria-hidden="true"></div>

        <div class="filter-row">
          <span class="filter-row-label">
            <Calendar :size="14" />
            年份分區
          </span>
          <div class="filter-group" role="tablist" aria-label="依年份篩選">
            <button
              v-for="yr in yearOptions"
              :key="yr.id"
              type="button"
              role="tab"
              class="filter-btn"
              :class="{ 'is-active': activeYear === yr.id }"
              :aria-selected="activeYear === yr.id"
              @click="activeYear = yr.id"
            >
              <span>{{ yr.label }}</span>
              <span class="filter-count">{{ getYearCount(yr.id) }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Summary & View Mode Switch -->
      <div class="gallery-toolbar">
        <div class="toolbar-left">
          <p class="status-text">
            共 <strong>{{ filteredMemories.length }}</strong> 張回憶
            <span v-if="activeYear !== 'all'"> · {{ activeYear }} 年</span>
            <span v-if="activeCategory !== 'all'">
              · {{ MEMORY_CATEGORY_LABELS[activeCategory] }}
            </span>
          </p>
          <button
            v-if="hasActiveFilter"
            type="button"
            class="reset-btn"
            @click="resetFilters"
          >
            <RotateCcw :size="13" />
            <span>重設</span>
          </button>
        </div>

        <div class="view-switch" role="group" aria-label="切換相簿檢視模式">
          <button
            type="button"
            class="view-btn"
            :class="{ 'is-active': viewMode === 'compact' }"
            :aria-pressed="viewMode === 'compact'"
            @click="viewMode = 'compact'"
          >
            <LayoutGrid :size="14" />
            <span>相片牆</span>
          </button>
          <button
            type="button"
            class="view-btn"
            :class="{ 'is-active': viewMode === 'detailed' }"
            :aria-pressed="viewMode === 'detailed'"
            @click="viewMode = 'detailed'"
          >
            <Rows3 :size="14" />
            <span>詳情卡片</span>
          </button>
        </div>
      </div>

      <!-- Grouped year sections -->
      <div v-if="groupedMemories.length > 0" class="year-groups">
        <section
          v-for="group in groupedMemories"
          :key="group.year"
          class="year-group"
          :aria-labelledby="`year-heading-${group.year}`"
        >
          <header class="year-group-header">
            <div>
              <h3 :id="`year-heading-${group.year}`" class="year-title">
                {{ group.meta.title }}
              </h3>
              <p class="year-subtitle">{{ group.meta.subtitle }}</p>
            </div>
            <span class="year-count-pill">{{ group.items.length }} 則回憶</span>
          </header>

          <!-- Compact Photo Wall Grid -->
          <div
            v-if="viewMode === 'compact'"
            class="compact-grid"
          >
            <article
              v-for="memory in group.items"
              :key="memory.id"
              class="compact-card"
            >
              <button
                type="button"
                class="compact-trigger"
                :aria-label="`檢視回憶照片：${memory.title}`"
                @click="
                  $emit('select-memory', {
                    memory,
                    list: filteredMemories,
                  })
                "
              >
                <img
                  :src="memory.image"
                  :alt="memory.alt"
                  :style="
                    memory.objectPosition
                      ? { objectPosition: memory.objectPosition }
                      : undefined
                  "
                  loading="lazy"
                />
                <span class="category-tag" :class="`is-${memory.category}`">
                  {{ MEMORY_CATEGORY_LABELS[memory.category] }}
                </span>
                <div class="compact-overlay">
                  <span class="compact-date">{{ memory.date }}</span>
                  <h4 class="compact-title">{{ memory.title }}</h4>
                </div>
              </button>
            </article>
          </div>

          <!-- Detailed Cards Grid -->
          <div v-else class="gallery-grid">
            <article
              v-for="memory in group.items"
              :key="memory.id"
              class="memory-card scroll-reveal"
            >
              <button
                type="button"
                class="memory-trigger"
                :aria-label="`檢視回憶照片：${memory.title}`"
                @click="
                  $emit('select-memory', {
                    memory,
                    list: filteredMemories,
                  })
                "
              >
                <div class="memory-image-wrap">
                  <img
                    :src="memory.image"
                    :alt="memory.alt"
                    :style="
                      memory.objectPosition
                        ? { objectPosition: memory.objectPosition }
                        : undefined
                    "
                    loading="lazy"
                  />
                  <span
                    class="category-tag"
                    :class="`is-${memory.category}`"
                  >
                    {{ MEMORY_CATEGORY_LABELS[memory.category] }}
                  </span>
                </div>

                <div class="memory-body">
                  <div class="memory-meta">
                    <span class="memory-location">
                      <MapPin :size="13" />
                      {{ memory.location }}
                    </span>
                    <span class="memory-date">{{ memory.date }}</span>
                  </div>
                  <h4 class="memory-title">{{ memory.title }}</h4>
                  <p class="memory-caption">{{ memory.caption }}</p>
                </div>
              </button>
            </article>
          </div>
        </section>
      </div>

      <!-- Empty state -->
      <div v-else class="empty-state">
        <p class="empty-title">這個年份與主題組合目前還沒有放進照片</p>
        <p class="empty-desc">之後可以再補上專屬回憶，或先切換回全部回憶瀏覽。</p>
        <button type="button" class="btn-reset-empty" @click="resetFilters">
          <RotateCcw :size="15" />
          <span>查看全部回憶</span>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.filter-panel {
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1rem 1.25rem;
  box-shadow: var(--shadow-soft);
  margin-bottom: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.filter-row {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.filter-row-label {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-width: 5.2rem;
  flex-shrink: 0;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--color-muted);
  letter-spacing: 0.04em;
}

.filter-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.filter-divider {
  height: 1px;
  background: var(--color-border);
}

.filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0.9rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
  color: var(--color-ink-soft);
  font-size: 0.84rem;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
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

.filter-count {
  font-family: var(--font-display);
  font-size: 0.74rem;
  padding: 0.06rem 0.38rem;
  border-radius: var(--radius-pill);
  background: rgba(120, 95, 84, 0.1);
  color: var(--color-muted);
}

.filter-btn.is-active .filter-count {
  background: rgba(255, 255, 255, 0.22);
  color: #ffffff;
}

.gallery-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-bottom: 1.75rem;
  padding-inline: 0.2rem;
}

.toolbar-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.status-text {
  font-size: 0.88rem;
  color: var(--color-muted);
  margin: 0;
}

.status-text strong {
  color: var(--color-rose-deep);
  font-weight: 700;
}

.reset-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.75rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
  color: var(--color-rose-deep);
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
}

.reset-btn:hover {
  background: var(--color-rose-soft);
}

.view-switch {
  display: inline-flex;
  padding: 0.22rem;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid var(--color-border-strong);
}

.view-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.36rem 0.85rem;
  border-radius: var(--radius-pill);
  border: none;
  background: transparent;
  color: var(--color-muted);
  font-size: 0.82rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.view-btn.is-active {
  background: var(--color-ink);
  color: #ffffff;
}

.year-groups {
  display: flex;
  flex-direction: column;
  gap: clamp(2.25rem, 4.5vw, 3.25rem);
}

.year-group-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.65rem;
  padding-bottom: 0.75rem;
  margin-bottom: 1.25rem;
  border-bottom: 1px solid var(--color-border-strong);
}

.year-title {
  font-family: var(--font-serif);
  font-size: clamp(1.2rem, 2.2vw, 1.55rem);
  font-weight: 700;
  color: var(--color-ink);
  margin: 0 0 0.2rem;
}

.year-subtitle {
  font-size: 0.88rem;
  color: var(--color-muted);
  margin: 0;
}

.year-count-pill {
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--color-gold);
  background: var(--color-gold-soft);
  padding: 0.26rem 0.75rem;
  border-radius: var(--radius-pill);
}

/* Compact Photo Wall Grid */
.compact-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.compact-card {
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--color-bg-soft);
  box-shadow: var(--shadow-soft);
  transition: transform 0.28s ease, box-shadow 0.28s ease;
}

.compact-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-card);
}

.compact-trigger {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  text-align: left;
  overflow: hidden;
}

.compact-trigger img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.compact-card:hover .compact-trigger img {
  transform: scale(1.05);
}

.compact-overlay {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  padding: 2.25rem 0.85rem 0.75rem;
  background: linear-gradient(180deg, transparent 0%, rgba(28, 20, 19, 0.78) 100%);
  color: #ffffff;
}

.compact-date {
  display: block;
  font-family: var(--font-display);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: rgba(255, 245, 235, 0.85);
}

.compact-title {
  font-family: var(--font-serif);
  font-size: 0.96rem;
  font-weight: 600;
  margin: 0.12rem 0 0;
  line-height: 1.35;
}

/* Detailed Cards Grid */
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 1.4rem;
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
  position: relative;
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

.category-tag {
  position: absolute;
  top: 0.6rem;
  left: 0.6rem;
  padding: 0.2rem 0.62rem;
  border-radius: var(--radius-pill);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  backdrop-filter: blur(8px);
  box-shadow: 0 4px 12px rgba(42, 33, 32, 0.14);
}

.category-tag.is-daily {
  background: rgba(253, 250, 246, 0.92);
  color: #5c5346;
}

.category-tag.is-celebration {
  background: rgba(184, 93, 107, 0.92);
  color: #ffffff;
}

.category-tag.is-travel {
  background: rgba(154, 111, 64, 0.92);
  color: #ffffff;
}

.memory-body {
  padding: 1.1rem 1.2rem 1.3rem;
  display: flex;
  flex-direction: column;
  gap: 0.42rem;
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
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--color-ink);
  margin: 0;
}

.memory-caption {
  font-size: 0.88rem;
  line-height: 1.7;
  color: var(--color-ink-soft);
  margin: 0;
}

.empty-state {
  text-align: center;
  padding: 3.25rem 1.5rem;
  background: rgba(255, 255, 255, 0.85);
  border: 1px dashed var(--color-border-strong);
  border-radius: var(--radius-md);
}

.empty-title {
  font-family: var(--font-serif);
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--color-ink);
  margin: 0 0 0.45rem;
}

.empty-desc {
  font-size: 0.9rem;
  color: var(--color-muted);
  margin: 0 0 1.3rem;
}

.btn-reset-empty {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.68rem 1.35rem;
  border-radius: var(--radius-pill);
  border: none;
  background: var(--color-rose);
  color: #ffffff;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-reset-empty:hover {
  background: var(--color-rose-deep);
}

@media (max-width: 1024px) {
  .compact-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .filter-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.45rem;
  }

  .filter-group {
    width: 100%;
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 0.2rem;
    scrollbar-width: none;
  }

  .filter-group::-webkit-scrollbar {
    display: none;
  }

  .compact-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.7rem;
  }

  .compact-title {
    font-size: 0.86rem;
  }
}
</style>
