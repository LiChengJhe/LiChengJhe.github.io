<template>
  <header class="site-nav" aria-label="頁面導覽">
    <nav class="site-nav__inner">
      <a href="#hero" class="site-nav__brand">2025.10.23</a>

      <ul class="site-nav__links">
        <li v-for="item in navItems" :key="item.href">
          <a :href="item.href" class="site-nav__link">{{ item.label }}</a>
        </li>
      </ul>

      <button
        type="button"
        class="site-nav__audio"
        :class="{ 'is-playing': isPlaying }"
        :aria-label="isPlaying ? '暫停背景音樂' : '播放背景音樂'"
        @click="$emit('toggle-audio')"
      >
        <span class="site-nav__audio-dot" aria-hidden="true"></span>
        <span>{{ isPlaying ? '旋律播放中' : '播放旋律' }}</span>
      </button>
    </nav>
  </header>
</template>

<script setup>
defineProps({
  isPlaying: {
    type: Boolean,
    default: false
  }
});

defineEmits(['toggle-audio']);

const navItems = [
  { href: '#timeline', label: '浪漫航線' },
  { href: '#memories', label: '回憶相簿' },
  { href: '#wishes', label: '心願信箋' },
  { href: '#proposal', label: '驚喜時刻' }
];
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
  width: min(100%, 820px);
  padding: 0.55rem 0.75rem 0.55rem 1.25rem;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid var(--border-subtle);
  box-shadow: 0 12px 32px rgba(82, 34, 62, 0.08);
  backdrop-filter: blur(18px);
}

.site-nav__brand {
  font-family: var(--font-serif);
  font-weight: 700;
  font-size: 1rem;
  letter-spacing: 0.08em;
  color: var(--primary-dark);
  white-space: nowrap;
}

.site-nav__links {
  display: flex;
  align-items: center;
  gap: clamp(0.35rem, 1.5vw, 1.1rem);
  list-style: none;
}

.site-nav__link {
  padding: 0.35rem 0.65rem;
  border-radius: var(--radius-pill);
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-body);
  transition: color 0.2s ease, background-color 0.2s ease;
  white-space: nowrap;
}

.site-nav__link:hover,
.site-nav__link:focus-visible {
  color: var(--primary-dark);
  background: var(--primary-soft);
  outline: none;
}

.site-nav__audio {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.42rem 0.95rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-strong);
  background: rgba(255, 255, 255, 0.9);
  color: var(--primary-dark);
  font-size: 0.82rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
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
}

.site-nav__audio-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.85;
}

@media (prefers-reduced-motion: no-preference) {
  .site-nav__audio.is-playing .site-nav__audio-dot {
    animation: audioPulse 1.6s ease-in-out infinite;
  }
}

@keyframes audioPulse {
  0%,
  100% {
    transform: scale(0.9);
    opacity: 0.7;
  }
  50% {
    transform: scale(1.3);
    opacity: 1;
  }
}

@media (max-width: 640px) {
  .site-nav__brand {
    display: none;
  }

  .site-nav__inner {
    padding: 0.45rem 0.65rem;
    gap: 0.4rem;
  }

  .site-nav__link {
    font-size: 0.8rem;
    padding: 0.3rem 0.45rem;
  }

  .site-nav__audio {
    padding: 0.38rem 0.7rem;
    font-size: 0.78rem;
  }
}
</style>
