<script setup lang="ts">
import { ArrowUp, BookHeart, Camera, Gem, MailOpen } from 'lucide-vue-next'
import { NAV_ITEMS } from '@/data/proposalData'

defineProps<{
  activeSection: string
  showBackToTop: boolean
}>()

defineEmits<{
  (e: 'scroll-top'): void
}>()

const iconMap: Record<string, typeof BookHeart> = {
  story: BookHeart,
  memories: Camera,
  letter: MailOpen,
  proposal: Gem,
}
</script>

<template>
  <!-- Mobile Bottom Quick-Jump Dock -->
  <nav class="mobile-dock" aria-label="行動版快速章節導覽">
    <a
      v-for="item in NAV_ITEMS"
      :key="item.id"
      :href="`#${item.id}`"
      class="dock-item"
      :class="{ 'is-active': activeSection === item.id }"
      :aria-current="activeSection === item.id ? 'location' : undefined"
    >
      <component :is="iconMap[item.id] ?? BookHeart" :size="17" />
      <span>{{ item.label }}</span>
    </a>
  </nav>

  <!-- Floating Back-to-Top Button -->
  <button
    v-show="showBackToTop"
    type="button"
    class="back-to-top"
    aria-label="回到頁面頂部"
    @click="$emit('scroll-top')"
  >
    <ArrowUp :size="18" />
  </button>
</template>

<style scoped>
.mobile-dock {
  display: none;
}

.back-to-top {
  position: fixed;
  right: 1.4rem;
  bottom: 1.5rem;
  z-index: 38;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--color-border-strong);
  background: rgba(255, 253, 249, 0.94);
  color: var(--color-rose-deep);
  box-shadow: var(--shadow-card);
  backdrop-filter: blur(10px);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition:
    transform 0.22s ease,
    background-color 0.22s ease,
    color 0.22s ease;
}

.back-to-top:hover {
  background: var(--color-rose);
  color: #ffffff;
  transform: translateY(-2px);
}

@media (max-width: 820px) {
  .mobile-dock {
    position: fixed;
    left: 50%;
    bottom: max(0.85rem, env(safe-area-inset-bottom));
    transform: translateX(-50%);
    z-index: 42;
    width: min(calc(100% - 1.5rem), 420px);
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.25rem;
    padding: 0.35rem;
    border-radius: var(--radius-pill);
    background: rgba(255, 253, 249, 0.94);
    border: 1px solid var(--color-border-strong);
    box-shadow: 0 12px 32px rgba(42, 33, 32, 0.16);
    backdrop-filter: blur(16px);
  }

  .dock-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.18rem;
    padding: 0.45rem 0.25rem;
    border-radius: var(--radius-pill);
    font-size: 0.72rem;
    font-weight: 500;
    color: var(--color-muted);
    transition:
      background-color 0.2s ease,
      color 0.2s ease;
  }

  .dock-item.is-active {
    background: var(--color-rose);
    color: #ffffff;
    font-weight: 600;
  }

  .back-to-top {
    right: 1rem;
    bottom: calc(4.8rem + env(safe-area-inset-bottom));
    width: 40px;
    height: 40px;
  }
}
</style>
