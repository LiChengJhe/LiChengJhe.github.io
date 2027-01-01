<template>
  <section id="itinerary" class="itinerary-section">
    <div class="container">
      <!-- Section Header -->
      <div class="section-title-wrap">
        <span class="section-tag">6 Days Itinerary</span>
        <h2 class="section-title">每日精華行程表</h2>
        <p class="section-desc">
          2026/10/08 ～ 10/13 關西 6 天 5 夜實際旅遊足跡 • 心齋橋、宇治平等院、天橋立伊根舟屋、琵琶湖、環球影城 USJ 與梅田
        </p>
      </div>

      <!-- Day Navigation Tabs -->
      <div class="days-nav-wrapper">
        <div class="days-nav" role="tablist" aria-label="行程天數切換">
          <button
            v-for="day in itineraryData"
            :key="day.dayNumber"
            type="button"
            role="tab"
            class="day-tab-btn"
            :class="{ active: activeDayNumber === day.dayNumber }"
            :aria-selected="activeDayNumber === day.dayNumber"
            @click="setActiveDay(day.dayNumber)"
          >
            <span class="tab-day-label font-display">Day 0{{ day.dayNumber }}</span>
            <span class="tab-date">{{ day.dateStr.slice(5) }} {{ day.weekday.slice(0, 2) }}</span>
            <span class="tab-sub-title">{{ getDayShortTitle(day) }}</span>
          </button>
        </div>
      </div>

      <!-- Active Day Content -->
      <div v-if="currentDay" class="day-content-card glass-card">
        <header class="day-hero-header">
          <div class="day-hero-top">
            <div class="day-badge-wrap">
              <span class="badge badge-maple font-display">Day 0{{ currentDay.dayNumber }}</span>
              <span class="day-full-date font-display">
                {{ currentDay.dateStr }} {{ currentDay.weekday }}
              </span>
            </div>
            <div class="day-weather-badge">{{ currentDay.weatherSummary }}</div>
          </div>

          <h3 class="day-main-title font-serif">{{ currentDay.title }}</h3>
          <p class="day-subtitle">{{ currentDay.subtitle }}</p>

          <!-- Transport & Tags -->
          <div class="day-meta-bar">
            <div class="meta-item">
              <span aria-hidden="true">🎫</span>
              <span class="meta-label">建議交通票券：</span>
              <span class="meta-val">{{ currentDay.transportPass }}</span>
            </div>

            <div class="meta-tags-list">
              <span v-for="tag in currentDay.tags" :key="tag" class="itinerary-tag">
                #{{ tag }}
              </span>
            </div>
          </div>

          <!-- Google Photos Album Banner -->
          <div v-if="currentDay.albumUrl" class="day-album-showcase">
            <div class="album-showcase-left">
              <div class="album-icon-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <path
                    fill="#b5382e"
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"
                  />
                </svg>
              </div>
              <div class="album-text-content">
                <div class="album-eyebrow font-display">
                  GOOGLE PHOTOS • {{ currentDay.dateStr.slice(5) }} {{ currentDay.weekday }} 原檔相簿
                </div>
                <div class="album-headline font-serif">{{ currentDay.title }} • 高畫質相簿</div>
                <div class="album-subline">
                  點擊開啟專屬相簿，瀏覽這一天我們留下的珍貴足跡原圖。
                </div>
              </div>
            </div>
            <a
              :href="currentDay.albumUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary btn-sm album-cta-btn"
            >
              <span>開啟相簿 ({{ currentDay.dateStr.slice(5) }})</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <!-- Dual Plan Selector (if applicable) -->
          <div v-if="currentDay.hasAlternative" class="plan-toggle-box">
            <div class="toggle-title font-serif">Day 05 行程雙方案選擇</div>
            <div class="plan-toggle-buttons">
              <button
                type="button"
                class="plan-btn"
                :class="{ active: activePlanVariant === 'A' }"
                @click="activePlanVariant = 'A'"
              >
                <span class="plan-btn-icon" aria-hidden="true">🎢</span>
                <div class="plan-btn-text">
                  <div class="plan-title">方案 A：環球影城 USJ 奇幻冒險</div>
                  <div class="plan-desc">瑪利歐世界、芙莉蓮光影展、萬聖節殭屍舞、哈利波特</div>
                </div>
              </button>

              <button
                type="button"
                class="plan-btn"
                :class="{ active: activePlanVariant === 'B' }"
                @click="activePlanVariant = 'B'"
              >
                <span class="plan-btn-icon" aria-hidden="true">🔴</span>
                <div class="plan-btn-text">
                  <div class="plan-title">方案 B：勝運勝尾寺 &amp; 萬博太陽之塔</div>
                  <div class="plan-desc">滿山勝運達摩、岡本太郎太陽之塔、EXPOCITY 採購</div>
                </div>
              </button>
            </div>
          </div>
        </header>

        <!-- Timeline List -->
        <div class="timeline-container">
          <ItineraryCard
            v-for="(item, index) in currentTimelineItems"
            :key="item.id"
            :item="item"
            :is-last="index === currentTimelineItems.length - 1"
            @open-lightbox="openLightbox"
          />
        </div>

        <!-- Day Footer Navigation -->
        <footer class="day-footer-summary">
          <div class="summary-actions">
            <button
              v-if="activeDayNumber > 1"
              type="button"
              class="btn btn-outline btn-sm"
              @click="goToPrevDay"
            >
              ← 前一天 (Day 0{{ activeDayNumber - 1 }})
            </button>
            <button
              v-if="activeDayNumber < 6"
              type="button"
              class="btn btn-primary btn-sm"
              @click="goToNextDay"
            >
              下一天 (Day 0{{ activeDayNumber + 1 }}) →
            </button>
            <a href="#birthday-card" class="btn btn-blush-soft btn-sm">
              <span>💌 閱讀 10/23 生日卡片</span>
            </a>
          </div>
        </footer>
      </div>
    </div>

    <!-- Native Dialog Photo Lightbox -->
    <PhotoLightbox
      :open="lightbox.open"
      :images="lightbox.images"
      :initial-index="lightbox.index"
      :caption="lightbox.caption"
      @close="closeLightbox"
    />
  </section>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import type { DailyPlan } from '../types'
import { itineraryData } from '../data/itinerary'
import { dayShortTitleMap } from '../data/navigation'
import { useDayNavigation } from '../composables/useDayNavigation'
import ItineraryCard from './ItineraryCard.vue'
import PhotoLightbox from './PhotoLightbox.vue'

const { activeDayNumber, setActiveDay, goToNextDay, goToPrevDay } = useDayNavigation()

const activePlanVariant = ref<'A' | 'B'>('A')

const lightbox = reactive({
  open: false,
  images: [] as string[],
  index: 0,
  caption: '',
})

function openLightbox(images: string[], index: number, caption: string) {
  lightbox.images = images
  lightbox.index = index
  lightbox.caption = caption
  lightbox.open = true
}

function closeLightbox() {
  lightbox.open = false
}

const currentDay = computed<DailyPlan>(
  () => itineraryData.find((d) => d.dayNumber === activeDayNumber.value) ?? itineraryData[0]
)

const currentTimelineItems = computed(() => {
  if (
    currentDay.value.hasAlternative &&
    activePlanVariant.value === 'B' &&
    currentDay.value.itemsPlanB
  ) {
    return currentDay.value.itemsPlanB
  }
  return currentDay.value.itemsPlanA
})

function getDayShortTitle(day: DailyPlan): string {
  if (dayShortTitleMap[day.dayNumber]) {
    return dayShortTitleMap[day.dayNumber]
  }
  const parts = day.title.split(/[・•]/)
  return parts[1]?.trim() || day.title
}
</script>

<style scoped>
.itinerary-section {
  padding: 5rem 0;
  scroll-margin-top: 4.5rem;
}

/* Day Tabs */
.days-nav-wrapper {
  margin-bottom: 1.75rem;
}

.days-nav {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.65rem;
  max-width: 1020px;
  margin: 0 auto;
}

@media (min-width: 960px) {
  .days-nav {
    grid-template-columns: repeat(6, 1fr);
    gap: 0.85rem;
  }
}

.day-tab-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0.85rem 0.5rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-subtle);
  background: rgba(255, 253, 249, 0.92);
  color: var(--text-secondary);
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.day-tab-btn:hover {
  border-color: rgba(181, 56, 46, 0.4);
  transform: translateY(-2px);
}

.day-tab-btn.active {
  background: linear-gradient(135deg, var(--primary-maple), var(--primary-maple-dark));
  color: #ffffff;
  border-color: var(--primary-maple);
  box-shadow: 0 10px 24px rgba(181, 56, 46, 0.3);
  transform: translateY(-2px);
}

.tab-day-label {
  font-size: 1rem;
  font-weight: 900;
  line-height: 1.2;
}

.tab-date {
  font-size: 0.74rem;
  font-weight: 600;
  opacity: 0.86;
  margin: 0.25rem 0;
}

.tab-sub-title {
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.3;
  text-align: center;
}

/* Main Content Card */
.day-content-card {
  background: rgba(255, 253, 249, 0.96);
  border-radius: var(--radius-xl);
  padding: 2rem 1.35rem;
  box-shadow: var(--shadow-lg);
}

@media (min-width: 768px) {
  .day-content-card {
    padding: 2.75rem 2.5rem;
  }
}

.day-hero-header {
  border-bottom: 1px dashed rgba(154, 120, 96, 0.3);
  padding-bottom: 1.85rem;
  margin-bottom: 2.25rem;
}

.day-hero-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.9rem;
}

.day-badge-wrap {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.day-full-date {
  font-size: 0.96rem;
  font-weight: 800;
  color: var(--kyoto-indigo);
}

.day-weather-badge {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--text-secondary);
  background: var(--bg-washi-warm);
  padding: 0.32rem 0.85rem;
  border-radius: var(--radius-full);
  border: 1px solid var(--border-subtle);
}

.day-main-title {
  font-size: 1.7rem;
  font-weight: 900;
  color: var(--primary-maple-dark);
  margin-bottom: 0.45rem;
  line-height: 1.35;
}

@media (min-width: 768px) {
  .day-main-title {
    font-size: 2.1rem;
  }
}

.day-subtitle {
  font-size: 0.98rem;
  color: var(--text-secondary);
  margin-bottom: 1.25rem;
  line-height: 1.65;
}

.day-meta-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  background: var(--bg-washi);
  padding: 0.85rem 1.2rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
}

.meta-item {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.35rem;
  font-size: 0.88rem;
}

.meta-label {
  font-weight: 700;
  color: var(--kyoto-indigo);
}

.meta-val {
  font-weight: 600;
  color: var(--primary-maple);
}

.meta-tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.itinerary-tag {
  font-size: 0.76rem;
  font-weight: 600;
  background: var(--accent-ginkgo-light);
  color: var(--accent-ginkgo-dark);
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius-full);
}

/* Google Photos Album Banner */
.day-album-showcase {
  margin-top: 1.25rem;
  padding: 1.15rem 1.35rem;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, #fffaf4, #fdf2ee);
  border: 1px solid rgba(181, 56, 46, 0.2);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

@media (min-width: 768px) {
  .day-album-showcase {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.album-showcase-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.album-icon-badge {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: #ffffff;
  border: 1px solid rgba(181, 56, 46, 0.16);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: var(--shadow-sm);
}

.album-eyebrow {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--primary-maple);
  margin-bottom: 0.15rem;
}

.album-headline {
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--kyoto-indigo);
}

.album-subline {
  font-size: 0.83rem;
  color: var(--text-secondary);
  margin-top: 0.15rem;
}

.album-cta-btn {
  flex-shrink: 0;
}

/* Plan Toggle */
.plan-toggle-box {
  margin-top: 1.5rem;
  background: var(--accent-ginkgo-light);
  border: 1px solid var(--border-gold);
  border-radius: var(--radius-lg);
  padding: 1.2rem;
}

.toggle-title {
  font-size: 1rem;
  font-weight: 800;
  color: var(--kyoto-indigo);
  margin-bottom: 0.85rem;
}

.plan-toggle-buttons {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}

@media (min-width: 680px) {
  .plan-toggle-buttons {
    grid-template-columns: 1fr 1fr;
  }
}

.plan-btn {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.95rem 1rem;
  border-radius: var(--radius-md);
  border: 1px solid rgba(217, 155, 56, 0.35);
  background: #ffffff;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.plan-btn:hover {
  border-color: var(--primary-maple);
}

.plan-btn.active {
  background: #fff8eb;
  border-color: var(--accent-ginkgo-dark);
  box-shadow: 0 6px 16px rgba(217, 155, 56, 0.2);
}

.plan-btn-icon {
  font-size: 1.75rem;
  flex-shrink: 0;
}

.plan-title {
  font-size: 0.94rem;
  font-weight: 800;
  color: var(--kyoto-indigo);
}

.plan-desc {
  font-size: 0.8rem;
  color: var(--text-secondary);
  margin-top: 0.15rem;
}

/* Timeline List */
.timeline-container {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

/* Day Summary Footer */
.day-footer-summary {
  margin-top: 2.5rem;
  padding-top: 1.75rem;
  border-top: 1px dashed rgba(154, 120, 96, 0.3);
}

.summary-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
}

@media (max-width: 640px) {
  .itinerary-section {
    padding: 3.5rem 0;
  }

  .day-content-card {
    padding: 1.5rem 1rem;
  }

  .day-main-title {
    font-size: 1.45rem;
  }
}
</style>
