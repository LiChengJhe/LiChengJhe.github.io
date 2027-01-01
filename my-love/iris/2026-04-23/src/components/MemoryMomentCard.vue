<template>
  <figure v-if="memory" class="memory-card">
    <div class="memory-card__frame">
      <a
        v-if="memory.link"
        class="memory-card__link"
        :href="memory.link"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`開啟 ${memoryDate} 回憶相簿`"
      >
        <img
          class="memory-card__image memory-card__image--clickable"
          :src="imageUrl"
          :alt="memory.caption"
          loading="lazy"
          decoding="async"
        />
      </a>
      <img
        v-else
        class="memory-card__image"
        :src="imageUrl"
        :alt="memory.caption"
        loading="lazy"
        decoding="async"
      />
    </div>

    <figcaption class="memory-card__caption">
      <div class="memory-card__meta">
        <time class="memory-card__date" :datetime="memoryDate">
          <span class="mdi mdi-calendar-heart" aria-hidden="true"></span>
          <span>{{ memoryDate }}</span>
        </time>

        <a
          v-if="memory.link"
          class="memory-card__album-link"
          :href="memory.link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>完整相簿</span>
          <span class="mdi mdi-open-in-new" aria-hidden="true"></span>
        </a>
      </div>

      <p class="memory-card__text">{{ memory.caption }}</p>
    </figcaption>
  </figure>
</template>

<script setup>
import { computed } from 'vue';
import { resolveMemoryImage } from '../utils/memoryAssets';

const props = defineProps({
  memory: {
    type: Object,
    default: null
  }
});

const imageUrl = computed(() => resolveMemoryImage(props.memory?.image));
const memoryDate = computed(() => props.memory?.date || '拍攝日期待補');
</script>

<style scoped>
.memory-card {
  display: grid;
  gap: 0.85rem;
}

.memory-card__frame {
  padding: 0.52rem;
  border-radius: var(--radius-md);
  background: var(--surface-paper-strong);
  border: 1px solid var(--border-subtle);
  box-shadow:
    0 14px 32px rgba(96, 46, 66, 0.12),
    inset 0 1px 0 var(--border-highlight);
}

.memory-card__link {
  display: block;
  border-radius: calc(var(--radius-md) - 6px);
  overflow: hidden;
}

.memory-card__image {
  width: 100%;
  height: auto;
  max-height: 440px;
  object-fit: cover;
  border-radius: calc(var(--radius-md) - 6px);
  transition: transform 0.36s ease, filter 0.36s ease;
}

.memory-card__image--clickable {
  cursor: pointer;
}

.memory-card__link:hover .memory-card__image,
.memory-card__link:focus-visible .memory-card__image {
  transform: scale(1.02);
  filter: brightness(1.03);
}

.memory-card__caption {
  display: grid;
  gap: 0.45rem;
  padding-inline: 0.2rem;
}

.memory-card__meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}

.memory-card__date {
  display: inline-flex;
  align-items: center;
  gap: 0.32rem;
  font-size: 0.82rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.04em;
  color: var(--ink-muted);
}

.memory-card__date .mdi {
  color: var(--accent-rose);
  font-size: 0.95rem;
}

.memory-card__album-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--accent-rose-deep);
  padding: 0.2rem 0.65rem;
  border-radius: var(--radius-pill);
  background: var(--surface-tint);
  border: 1px solid var(--border-subtle);
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.memory-card__album-link:hover {
  background: rgba(232, 155, 180, 0.26);
  border-color: var(--border-strong);
}

.memory-card__album-link .mdi {
  font-size: 0.86rem;
}

.memory-card__text {
  font-family: var(--font-serif);
  font-size: 0.92rem;
  line-height: 1.7;
  color: var(--ink-secondary);
  text-wrap: pretty;
}

@media (prefers-reduced-motion: reduce) {
  .memory-card__image {
    transition: none;
  }

  .memory-card__link:hover .memory-card__image {
    transform: none;
  }
}
</style>
