<template>
  <article class="timeline-item">
    <!-- Time & Icon Column -->
    <div class="timeline-time-col">
      <time class="time-badge font-display">{{ item.time }}</time>
      <div class="timeline-node" aria-hidden="true">
        <span class="node-icon">{{ itemIcon }}</span>
      </div>
      <div v-if="!isLast" class="timeline-line" aria-hidden="true"></div>
    </div>

    <!-- Content Card -->
    <div class="timeline-card">
      <header class="card-head">
        <h4 class="card-title">{{ item.title }}</h4>
      </header>

      <p v-if="item.description" class="card-desc">{{ item.description }}</p>

      <!-- Photo Showcase -->
      <figure v-if="photoList.length > 0" class="photo-figure">
        <div class="photo-wrapper">
          <button
            type="button"
            class="photo-trigger"
            :aria-label="`放大查看：${item.imageCaption || item.title}`"
            @click="emit('open-lightbox', photoList, activePhotoIndex, item.imageCaption || item.title)"
          >
            <img
              :src="activePhotoUrl"
              :alt="item.imageCaption || item.title"
              class="itinerary-photo-img"
              loading="lazy"
              decoding="async"
            />
          </button>

          <!-- Multi-photo Carousel Controls -->
          <template v-if="photoList.length > 1">
            <span class="photo-count-pill font-display">
              {{ activePhotoIndex + 1 }} / {{ photoList.length }}
            </span>
            <button
              type="button"
              class="photo-nav-btn prev-btn"
              aria-label="上一張照片"
              @click.stop="prevPhoto"
            >
              ‹
            </button>
            <button
              type="button"
              class="photo-nav-btn next-btn"
              aria-label="下一張照片"
              @click.stop="nextPhoto"
            >
              ›
            </button>
            <div class="photo-dots" role="tablist" aria-label="切換照片">
              <button
                v-for="(_, pIdx) in photoList"
                :key="pIdx"
                type="button"
                class="photo-dot"
                :class="{ active: activePhotoIndex === pIdx }"
                :aria-label="`第 ${pIdx + 1} 張照片`"
                :aria-selected="activePhotoIndex === pIdx"
                @click.stop="activePhotoIndex = pIdx"
              ></button>
            </div>
          </template>
        </div>

        <figcaption class="photo-caption font-serif">
          <span class="caption-text">
            <span class="caption-mark" aria-hidden="true">✦</span>
            {{ item.imageCaption || '行程甜蜜紀念' }}
          </span>
          <span class="caption-zoom-hint">點擊看大圖</span>
        </figcaption>
      </figure>

      <!-- Romantic Note Callout -->
      <aside v-if="item.romanticNote" class="romantic-note-box font-serif">
        <div class="romantic-note-header">
          <span class="romantic-note-heart" aria-hidden="true">♥</span>
          <span class="romantic-note-tag">承哲的心動便箋</span>
        </div>
        <p class="romantic-note-text">「{{ item.romanticNote }}」</p>
      </aside>
    </div>
  </article>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { ItineraryItem } from '../types'
import { resolveItemIcon } from '../utils/itineraryIcons'

const props = defineProps<{
  item: ItineraryItem
  isLast: boolean
}>()

const emit = defineEmits<{
  'open-lightbox': [images: string[], index: number, caption: string]
}>()

const activePhotoIndex = ref(0)

const itemIcon = computed(() => resolveItemIcon(props.item))

const photoList = computed<string[]>(() => {
  if (props.item.images && props.item.images.length > 0) {
    return props.item.images
  }
  return props.item.image ? [props.item.image] : []
})

const activePhotoUrl = computed(() => photoList.value[activePhotoIndex.value] ?? '')

function prevPhoto() {
  if (photoList.value.length <= 1) return
  activePhotoIndex.value =
    (activePhotoIndex.value - 1 + photoList.value.length) % photoList.value.length
}

function nextPhoto() {
  if (photoList.value.length <= 1) return
  activePhotoIndex.value = (activePhotoIndex.value + 1) % photoList.value.length
}
</script>

<style scoped>
.timeline-item {
  display: flex;
  gap: 0.9rem;
  position: relative;
}

@media (min-width: 640px) {
  .timeline-item {
    gap: 1.5rem;
  }
}

.timeline-time-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 66px;
  position: relative;
  flex-shrink: 0;
}

@media (min-width: 640px) {
  .timeline-time-col {
    min-width: 82px;
  }
}

.time-badge {
  font-size: 0.92rem;
  font-weight: 800;
  color: var(--primary-maple);
  background: var(--primary-maple-soft);
  padding: 0.22rem 0.6rem;
  border-radius: var(--radius-full);
  margin-bottom: 0.55rem;
  border: 1px solid rgba(181, 56, 46, 0.16);
  letter-spacing: 0.02em;
}

.timeline-node {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #ffffff;
  border: 2px solid var(--primary-maple);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(181, 56, 46, 0.16);
  z-index: 2;
}

.node-icon {
  font-size: 1.15rem;
  line-height: 1;
}

.timeline-line {
  position: absolute;
  top: 76px;
  bottom: -24px;
  width: 2px;
  background: repeating-linear-gradient(
    180deg,
    rgba(181, 56, 46, 0.3) 0px,
    rgba(181, 56, 46, 0.3) 4px,
    transparent 4px,
    transparent 9px
  );
  left: 50%;
  transform: translateX(-50%);
  z-index: 1;
}

/* Card */
.timeline-card {
  flex: 1;
  min-width: 0;
  padding: 1.35rem 1.5rem;
  background: #ffffff;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.timeline-card:hover {
  border-color: rgba(181, 56, 46, 0.24);
  box-shadow: var(--shadow-md);
}

.card-head {
  margin-bottom: 0.5rem;
}

.card-title {
  font-size: 1.14rem;
  font-weight: 800;
  color: var(--kyoto-indigo);
  line-height: 1.4;
}

.card-desc {
  font-size: 0.94rem;
  color: var(--text-secondary);
  line-height: 1.75;
}

/* Photo Showcase */
.photo-figure {
  margin-top: 1.1rem;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--border-subtle);
  background: var(--bg-washi);
}

.photo-wrapper {
  position: relative;
  overflow: hidden;
  background: #efe8de;
}

.photo-trigger {
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: transparent;
  cursor: zoom-in;
  overflow: hidden;
}

.itinerary-photo-img {
  display: block;
  width: 100%;
  max-height: 440px;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}

@media (prefers-reduced-motion: no-preference) {
  .photo-trigger:hover .itinerary-photo-img {
    transform: scale(1.025);
  }
}

.photo-count-pill {
  position: absolute;
  top: 12px;
  right: 12px;
  font-size: 0.75rem;
  font-weight: 700;
  color: #fff;
  background: rgba(24, 28, 44, 0.68);
  backdrop-filter: blur(6px);
  padding: 0.2rem 0.65rem;
  border-radius: var(--radius-full);
  pointer-events: none;
}

.photo-nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.45);
  background: rgba(24, 28, 44, 0.52);
  color: #fff;
  font-size: 1.4rem;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  backdrop-filter: blur(4px);
  transition: background-color 0.2s ease;
}

.photo-nav-btn:hover {
  background: var(--primary-maple);
  border-color: var(--primary-maple);
}

.prev-btn {
  left: 12px;
}

.next-btn {
  right: 12px;
}

.photo-dots {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.45rem;
  padding: 0.28rem 0.55rem;
  border-radius: var(--radius-full);
  background: rgba(24, 28, 44, 0.45);
  backdrop-filter: blur(4px);
}

.photo-dot {
  width: 8px;
  height: 8px;
  padding: 0;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.55);
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.photo-dot.active {
  background: #ffffff;
  transform: scale(1.25);
}

.photo-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.7rem 1rem;
  background: linear-gradient(180deg, #fcf9f4, #f7f1e8);
  border-top: 1px solid var(--border-subtle);
  font-size: 0.86rem;
  color: var(--text-secondary);
}

.caption-text {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-weight: 600;
  color: var(--kyoto-indigo);
}

.caption-mark {
  color: var(--accent-ginkgo-dark);
  font-size: 0.75rem;
}

.caption-zoom-hint {
  font-family: var(--font-sans);
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--text-muted);
  white-space: nowrap;
}

/* Romantic Note */
.romantic-note-box {
  margin-top: 1rem;
  padding: 0.9rem 1.15rem;
  background: linear-gradient(135deg, rgba(253, 242, 245, 0.88), rgba(254, 248, 239, 0.9));
  border-left: 3px solid var(--accent-blush);
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
}

.romantic-note-header {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin-bottom: 0.3rem;
}

.romantic-note-heart {
  color: var(--accent-blush);
  font-size: 0.85rem;
}

.romantic-note-tag {
  font-family: var(--font-sans);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--accent-blush-dark);
}

.romantic-note-text {
  font-size: 0.92rem;
  line-height: 1.75;
  color: #5b2c36;
}

@media (max-width: 640px) {
  .timeline-time-col {
    min-width: 56px;
  }

  .time-badge {
    font-size: 0.78rem;
    padding: 0.18rem 0.45rem;
  }

  .timeline-node {
    width: 34px;
    height: 34px;
  }

  .node-icon {
    font-size: 1rem;
  }

  .timeline-card {
    padding: 1.1rem 1rem;
  }

  .card-title {
    font-size: 1.02rem;
  }

  .photo-caption {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.2rem;
    padding: 0.6rem 0.85rem;
  }
}
</style>
