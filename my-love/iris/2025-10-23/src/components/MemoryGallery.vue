<template>
  <section id="memories" class="section-shell gallery" aria-labelledby="memories-title">
    <SectionHeader
      eyebrow="Treasure Collection"
      title="專屬於我們的相簿"
      subtitle="這些片刻都值得被珍藏。點開照片，就能看到我們一起寫下的故事，也歡迎連到完整相簿細細回味。"
      heading-id="memories-title"
    >
      <MediaFilmFrame
        :src="HEADER_FILM.src"
        :label="HEADER_FILM.label"
        :hint="HEADER_FILM.hint"
        max-width="540px"
      />
    </SectionHeader>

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
              decoding="async"
            />
            <span class="memory-card__index" aria-hidden="true">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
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
import SectionHeader from './SectionHeader.vue';
import MediaFilmFrame from './MediaFilmFrame.vue';
import MemoryLightbox from './MemoryLightbox.vue';
import { HEADER_FILM, MEMORIES } from '../data/memories';
import { useScrollReveal } from '../composables/useScrollReveal';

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
.gallery__grid {
  position: relative;
  z-index: var(--layer-section-content);
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(272px, 1fr));
  gap: clamp(1.3rem, 2.4vw, 1.9rem);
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
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.3s ease,
    border-color 0.3s ease;
}

.memory-card--visible {
  opacity: 1;
  transform: translateY(0);
}

.memory-card:hover {
  transform: translateY(-5px);
  border-color: var(--border-gold);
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
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.memory-card:hover .memory-card__media img {
  transform: scale(1.05);
}

.memory-card__index {
  position: absolute;
  top: 0.7rem;
  left: 0.75rem;
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius-pill);
  background: rgba(255, 253, 252, 0.84);
  backdrop-filter: blur(6px);
  font-family: var(--font-serif);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--primary-dark);
}

.memory-card__zoom-hint {
  position: absolute;
  bottom: 0.75rem;
  right: 0.75rem;
  padding: 0.3rem 0.78rem;
  border-radius: var(--radius-pill);
  background: rgba(43, 22, 35, 0.72);
  backdrop-filter: blur(6px);
  color: #fff;
  font-size: 0.76rem;
  letter-spacing: 0.06em;
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.memory-card:hover .memory-card__zoom-hint,
.memory-card__trigger:focus-visible .memory-card__zoom-hint {
  opacity: 1;
  transform: translateY(0);
}

.memory-card__body {
  padding: 1.25rem 1.4rem 1.45rem;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  flex: 1;
}

.memory-card__title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-dark);
}

.memory-card__caption {
  font-size: 0.92rem;
  color: var(--text-body);
  line-height: 1.78;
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
