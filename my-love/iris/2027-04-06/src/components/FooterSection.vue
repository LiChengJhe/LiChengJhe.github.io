<script setup lang="ts">
import { Heart } from 'lucide-vue-next'
import { ARCHIVE_LINKS } from '@/data/proposalData'
</script>

<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <Heart class="footer-heart" :size="18" />
        <p class="footer-title">承哲 &amp; 彥伃 · 2027.04.06</p>
        <p class="footer-note">從 2023 年相遇至今，每一頁都是只屬於我們的回憶收藏。</p>
      </div>

      <nav class="archive-nav" aria-label="歷年紀念網頁連結">
        <a
          v-for="link in ARCHIVE_LINKS"
          :key="link.date"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="archive-pill"
        >
          <span class="archive-date">{{ link.date }}</span>
          <span class="archive-label">{{ link.label }}</span>
        </a>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--color-border);
  background: rgba(255, 253, 249, 0.8);
  padding-block: 3.25rem;
}

@media (max-width: 820px) {
  .footer {
    padding-bottom: 6.25rem;
  }
}

.footer-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.75rem;
  text-align: center;
}

.footer-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
}

.footer-heart {
  color: var(--color-rose);
  fill: rgba(184, 93, 107, 0.2);
}

.footer-title {
  font-family: var(--font-serif);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-ink);
  margin: 0;
}

.footer-note {
  font-size: 0.88rem;
  color: var(--color-muted);
  margin: 0;
}

.archive-nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.65rem;
}

.archive-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.42rem 0.9rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  font-size: 0.82rem;
  color: var(--color-ink-soft);
  transition: border-color 0.2s ease, color 0.2s ease;
}

.archive-pill:hover {
  border-color: var(--color-rose);
  color: var(--color-rose);
}

.archive-date {
  font-family: var(--font-display);
  color: var(--color-gold);
}
</style>
