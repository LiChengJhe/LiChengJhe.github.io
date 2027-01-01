<template>
  <section id="memories" class="section-shell gallery" aria-labelledby="memories-title">
    <header class="section-header">
      <span class="eyebrow">Treasure Collection</span>
      <h2 id="memories-title">專屬於我們的相簿</h2>
      <p>
        這些片刻都值得被珍藏。點開照片，就能看到我們一起寫下的故事，也歡迎連到完整相簿細細回味。
      </p>

      <figure class="gallery__film" :aria-label="HEADER_FILM.label">
        <div class="gallery__film-frame">
          <video
            :src="HEADER_FILM.src"
            autoplay
            muted
            loop
            playsinline
            controls
            preload="metadata"
          ></video>
          <span class="gallery__film-hint">{{ HEADER_FILM.hint }}</span>
        </div>
      </figure>
    </header>

    <div class="gallery__grid" role="list">
      <article
        v-for="(memory, index) in MEMORIES"
        :key="memory.id"
        :ref="registerElement"
        class="memory-card"
        role="listitem"
      >
        <button
          type="button"
          class="memory-card__trigger"
          :aria-label="`放大檢視 ${memory.title} 的照片`"
          @click="openLightbox(index)"
        >
          <div class="memory-card__media">
            <img
              :src="memory.image"
              :alt="memory.alt"
              :style="memory.focus ? { objectPosition: memory.focus } : undefined"
              loading="lazy"
            />
            <span class="memory-card__zoom-hint" aria-hidden="true">點擊放大</span>
          </div>
        </button>

        <div class="memory-card__body">
          <h3 class="memory-card__title">{{ memory.title }}</h3>
          <p class="memory-card__caption">{{ memory.caption }}</p>
          <a
            v-if="memory.link"
            :href="memory.link"
            target="_blank"
            rel="noopener noreferrer"
            class="memory-card__link"
          >
            檢視完整相簿 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    </div>

    <MemoryLightbox
      :memory="activeMemory"
      :current-index="activeIndex ?? 0"
      :total="MEMORIES.length"
      @close="closeLightbox"
      @prev="showPrevMemory"
      @next="showNextMemory"
    />
  </section>
</template>

<script setup>
import { computed, ref } from 'vue';
import { HEADER_FILM, MEMORIES } from '../data/memories';
import { useScrollReveal } from '../composables/useScrollReveal';
import MemoryLightbox from './MemoryLightbox.vue';

const { registerElement } = useScrollReveal('memory-card--visible', {
  threshold: 0.08,
  rootMargin: '0px 0px -30px 0px'
});

const activeIndex = ref(null);

const activeMemory = computed(() =>
  activeIndex.value !== null ? MEMORIES[activeIndex.value] : null
);

const openLightbox = (index) => {
  activeIndex.value = index;
};

const closeLightbox = () => {
  activeIndex.value = null;
};

const showPrevMemory = () => {
  if (activeIndex.value === null) return;
  activeIndex.value = (activeIndex.value - 1 + MEMORIES.length) % MEMORIES.length;
};

const showNextMemory = () => {
  if (activeIndex.value === null) return;
  activeIndex.value = (activeIndex.value + 1) % MEMORIES.length;
};
</script>

<style scoped>
.gallery__film {
  margin-top: 0.75rem;
  width: min(100%, 540px);
}

.gallery__film-frame {
  position: relative;
  border-radius: 22px;
  overflow: hidden;
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-card);
  background: #22101d;
}

.gallery__film-frame video {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.gallery__film-hint {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 0.3rem 0.8rem;
  border-radius: var(--radius-pill);
  background: rgba(47, 24, 41, 0.72);
  color: #fff;
  font-size: 0.78rem;
  letter-spacing: 0.05em;
  pointer-events: none;
}

.gallery__grid {
  position: relative;
  z-index: var(--layer-section-content);
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: clamp(1.25rem, 2.4vw, 1.85rem);
}

.memory-card {
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-card);
  background: var(--surface-elevated);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-card);
  overflow: hidden;
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 0.5s ease,
    transform 0.4s ease,
    box-shadow 0.3s ease,
    border-color 0.3s ease;
}

.memory-card--visible {
  opacity: 1;
  transform: translateY(0);
}

.memory-card:hover {
  transform: translateY(-5px);
  border-color: var(--border-strong);
  box-shadow: var(--shadow-elevated);
}

.memory-card__trigger {
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
}

.memory-card__trigger:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: -2px;
}

.memory-card__media {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #f5e6ed;
}

.memory-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
}

.memory-card:hover .memory-card__media img {
  transform: scale(1.05);
}

.memory-card__zoom-hint {
  position: absolute;
  bottom: 0.75rem;
  right: 0.75rem;
  padding: 0.3rem 0.75rem;
  border-radius: var(--radius-pill);
  background: rgba(47, 24, 41, 0.72);
  color: #fff;
  font-size: 0.76rem;
  letter-spacing: 0.06em;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.memory-card:hover .memory-card__zoom-hint,
.memory-card__trigger:focus-visible .memory-card__zoom-hint {
  opacity: 1;
}

.memory-card__body {
  padding: 1.25rem 1.35rem 1.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  flex: 1;
}

.memory-card__title {
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--text-dark);
}

.memory-card__caption {
  font-size: 0.92rem;
  color: var(--text-body);
  line-height: 1.75;
}

.memory-card__link {
  margin-top: auto;
  padding-top: 0.65rem;
  align-self: flex-start;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--primary-dark);
  border-bottom: 1px solid transparent;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.memory-card__link:hover,
.memory-card__link:focus-visible {
  color: var(--primary);
  border-color: var(--primary);
  outline: none;
}
</style>
