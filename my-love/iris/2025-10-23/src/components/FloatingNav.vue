<template>
  <header class="site-nav" aria-label="頁面導覽">
    <nav class="site-nav__inner">
      <a
        href="#hero"
        class="site-nav__brand"
        :aria-current="activeId === 'hero' ? 'location' : undefined"
      >
        2025.10.23
      </a>

      <ul class="site-nav__links">
        <li v-for="item in NAV_ITEMS" :key="item.id">
          <a
            :href="`#${item.id}`"
            class="site-nav__link"
            :class="{ 'is-active': activeId === item.id }"
            :aria-current="activeId === item.id ? 'location' : undefined"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>

      <button
        type="button"
        class="site-nav__audio"
        :class="{ 'is-playing': isPlaying }"
        :aria-label="isPlaying ? '暫停背景音樂' : '播放背景音樂'"
        @click="$emit('toggle-audio')"
      >
        <span class="site-nav__eq" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </span>
        <span>{{ isPlaying ? '旋律播放中' : '播放旋律' }}</span>
      </button>
    </nav>
  </header>
</template>

<script setup>
import { useActiveSection } from '../composables/useActiveSection';

defineProps({
  isPlaying: {
    type: Boolean,
    default: false
  }
});

defineEmits(['toggle-audio']);

const NAV_ITEMS = [
  { id: 'timeline', label: '浪漫航線' },
  { id: 'memories', label: '回憶相簿' },
  { id: 'wishes', label: '心願信箋' },
  { id: 'proposal', label: '驚喜時刻' }
];

const { activeId } = useActiveSection(['hero', ...NAV_ITEMS.map((item) => item.id)]);
</script>

<style scoped>
.site-nav {
  position: sticky;
  top: 0.85rem;
  z-index: var(--layer-nav);
  display: flex;
  justify-content: center;
  padding-inline: 1rem;
  pointer-events: none;
}

.site-nav__inner {
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(0.75rem, 2vw, 1.8rem);
  width: min(100%, 840px);
  padding: 0.5rem 0.65rem 0.5rem 1.35rem;
  border-radius: var(--radius-pill);
  background: rgba(255, 253, 252, 0.84);
  border: 1px solid var(--border-subtle);
  box-shadow:
    0 12px 34px rgba(72, 28, 52, 0.085),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
}

.site-nav__brand {
  font-family: var(--font-serif);
  font-weight: 700;
  font-size: 1.02rem;
  letter-spacing: 0.1em;
  color: var(--primary-dark);
  white-space: nowrap;
  transition: color 0.2s ease;
}

.site-nav__brand:hover,
.site-nav__brand:focus-visible {
  color: var(--primary);
  outline: none;
}

.site-nav__links {
  display: flex;
  align-items: center;
  gap: clamp(0.25rem, 1.3vw, 0.9rem);
  list-style: none;
}

.site-nav__link {
  padding: 0.36rem 0.72rem;
  border-radius: var(--radius-pill);
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-body);
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
  white-space: nowrap;
}

.site-nav__link:hover,
.site-nav__link:focus-visible,
.site-nav__link.is-active {
  color: var(--primary-dark);
  background: var(--primary-soft);
  outline: none;
}

.site-nav__link.is-active {
  font-weight: 600;
}

.site-nav__audio {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.44rem 1rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-strong);
  background: rgba(255, 255, 255, 0.92);
  color: var(--primary-dark);
  font-size: 0.82rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.site-nav__audio:hover,
.site-nav__audio:focus-visible {
  border-color: var(--primary);
  background: var(--primary-soft);
  outline: none;
}

.site-nav__audio.is-playing {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  border-color: transparent;
  color: #fff;
  box-shadow: 0 8px 20px rgba(209, 69, 118, 0.28);
}

.site-nav__eq {
  display: inline-flex;
  align-items: flex-end;
  gap: 2px;
  height: 11px;
}

.site-nav__eq span {
  width: 2.5px;
  height: 5px;
  border-radius: 2px;
  background: currentColor;
  transform-origin: bottom;
}

.site-nav__eq span:nth-child(2) {
  height: 10px;
}

.site-nav__eq span:nth-child(3) {
  height: 7px;
}

@media (prefers-reduced-motion: no-preference) {
  .site-nav__audio.is-playing .site-nav__eq span {
    animation: eqBounce 1.1s ease-in-out infinite;
  }

  .site-nav__audio.is-playing .site-nav__eq span:nth-child(2) {
    animation-delay: 0.18s;
  }

  .site-nav__audio.is-playing .site-nav__eq span:nth-child(3) {
    animation-delay: 0.34s;
  }
}

@keyframes eqBounce {
  0%,
  100% {
    transform: scaleY(0.45);
  }
  50% {
    transform: scaleY(1);
  }
}

@media (max-width: 640px) {
  .site-nav__brand {
    display: none;
  }

  .site-nav__inner {
    padding: 0.44rem 0.6rem;
    gap: 0.35rem;
  }

  .site-nav__link {
    font-size: 0.8rem;
    padding: 0.3rem 0.48rem;
  }

  .site-nav__audio {
    padding: 0.38rem 0.72rem;
    font-size: 0.78rem;
  }
}
</style>
