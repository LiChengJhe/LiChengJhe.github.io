<template>
  <header class="navbar" :class="{ 'navbar-scrolled': isScrolled }">
    <div class="container navbar-inner">
      <a href="#" class="brand-logo" @click="closeMobileMenu">
        <span class="logo-mark" aria-hidden="true">✦</span>
        <span class="logo-text font-serif">
          Kansai Journey <span class="logo-sub font-display">2026</span>
        </span>
      </a>

      <!-- Desktop Nav Links -->
      <nav class="nav-links" aria-label="主要導覽">
        <a
          v-for="link in desktopNavLinks"
          :key="link.href"
          :href="link.href"
          class="nav-link"
          :class="{
            'special-link': link.special,
            'is-active': activeSection === link.href,
          }"
        >
          <span class="nav-icon" aria-hidden="true">{{ link.icon }}</span>
          <span>{{ link.label }}</span>
        </a>
      </nav>

      <!-- Right Actions -->
      <div class="nav-actions">
        <a
          href="#birthday-card"
          class="btn-surprise-mini"
          title="閱讀 10/23 專屬生日手寫信"
        >
          <span aria-hidden="true">💌</span>
          <span>慶生卡片</span>
        </a>

        <button
          type="button"
          class="mobile-menu-btn"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="mobile-nav-drawer"
          aria-label="切換導覽選單"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <span aria-hidden="true">{{ isMobileMenuOpen ? '✕' : '☰' }}</span>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <Teleport to="body">
      <Transition name="drawer-fade">
        <div
          v-if="isMobileMenuOpen"
          class="mobile-drawer-backdrop"
          @click.self="closeMobileMenu"
        >
          <nav
            id="mobile-nav-drawer"
            class="mobile-drawer"
            aria-label="行動版導覽選單"
          >
            <div class="mobile-drawer-header">
              <div class="drawer-title-group">
                <span class="drawer-title font-serif">關西旅程 • 導覽選單</span>
                <span class="drawer-sub">10/23 彥伃生日專屬紀念</span>
              </div>
              <button
                type="button"
                class="mobile-drawer-close"
                aria-label="關閉選單"
                @click="closeMobileMenu"
              >
                ✕
              </button>
            </div>

            <div class="mobile-links-list">
              <template v-for="item in mobileNavLinks" :key="item.mobileTitle">
                <a
                  v-if="item.external"
                  :href="item.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="mobile-nav-link"
                  :class="`variant-${item.variant || 'default'}`"
                  @click="closeMobileMenu"
                >
                  <span class="m-icon" aria-hidden="true">{{ item.icon }}</span>
                  <div class="m-text">
                    <div class="m-title">{{ item.mobileTitle }}</div>
                    <div class="m-desc">{{ item.mobileDesc }}</div>
                  </div>
                  <span class="m-arrow" aria-hidden="true">↗</span>
                </a>

                <a
                  v-else
                  :href="item.href"
                  class="mobile-nav-link"
                  :class="`variant-${item.variant || 'default'}`"
                  @click.prevent="handleMobileLink(item.href)"
                >
                  <span class="m-icon" aria-hidden="true">{{ item.icon }}</span>
                  <div class="m-text">
                    <div class="m-title">{{ item.mobileTitle }}</div>
                    <div class="m-desc">{{ item.mobileDesc }}</div>
                  </div>
                  <span v-if="item.badge" class="m-badge">{{ item.badge }}</span>
                </a>
              </template>
            </div>

            <!-- Quick Day Switcher -->
            <div class="mobile-days-quickbar">
              <div class="quickbar-title">行程天數快速直達</div>
              <div class="quickbar-grid">
                <button
                  v-for="item in quickDays"
                  :key="item.day"
                  type="button"
                  class="quick-day-card"
                  @click="handleDayJump(item.day)"
                >
                  <div class="card-top-row">
                    <span class="card-day-icon" aria-hidden="true">{{ item.icon }}</span>
                    <span class="card-day-num font-display">{{ item.label }}</span>
                  </div>
                  <div class="card-day-spot">{{ item.spot }}</div>
                </button>
              </div>
            </div>

            <div class="mobile-drawer-footer font-serif">
              祝最親愛的彥伃 10/23 生日快樂
            </div>
          </nav>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { desktopNavLinks, mobileNavLinks, quickDays } from '../data/navigation'
import { useScrollState } from '../composables/useScrollState'
import { useDayNavigation, scrollToSection } from '../composables/useDayNavigation'

const { isScrolled, activeSection } = useScrollState()
const { jumpToDay } = useDayNavigation()

const isMobileMenuOpen = ref(false)

function closeMobileMenu() {
  isMobileMenuOpen.value = false
}

function handleMobileLink(targetHash: string) {
  closeMobileMenu()
  const sectionId = targetHash.replace(/^#/, '')
  setTimeout(() => {
    scrollToSection(sectionId)
  }, 140)
}

function handleDayJump(day: number) {
  closeMobileMenu()
  setTimeout(() => {
    jumpToDay(day)
  }, 140)
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 0.9rem 0;
  transition: padding 0.3s ease, background-color 0.3s ease, box-shadow 0.3s ease;
  background: rgba(250, 246, 240, 0.84);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(154, 120, 96, 0.12);
}

.navbar-scrolled {
  padding: 0.6rem 0;
  background: rgba(255, 253, 249, 0.95);
  box-shadow: 0 6px 24px rgba(42, 28, 20, 0.07);
  border-bottom-color: rgba(181, 56, 46, 0.12);
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: var(--kyoto-indigo);
  font-weight: 800;
  font-size: 1.12rem;
  letter-spacing: 0.01em;
  flex-shrink: 0;
}

.logo-mark {
  color: var(--primary-maple);
  font-size: 1.05rem;
}

.logo-sub {
  color: var(--accent-ginkgo-dark);
  font-size: 0.88rem;
  font-weight: 700;
  margin-left: 0.15rem;
}

.nav-links {
  display: none;
  align-items: center;
  gap: 0.45rem;
}

@media (min-width: 960px) {
  .nav-links {
    display: flex;
  }
}

.nav-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  text-decoration: none;
  color: var(--text-secondary);
  font-size: 0.88rem;
  font-weight: 600;
  padding: 0.4rem 0.85rem;
  border-radius: var(--radius-full);
  transition: background-color 0.2s ease, color 0.2s ease;
}

.nav-link:hover,
.nav-link.is-active {
  color: var(--primary-maple-dark);
  background: var(--primary-maple-soft);
}

.special-link {
  color: var(--accent-blush-dark);
}

.special-link:hover,
.special-link.is-active {
  color: var(--accent-blush-dark);
  background: var(--accent-blush-soft);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.55rem;
}

.btn-surprise-mini {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.44rem 0.95rem;
  background: linear-gradient(135deg, var(--accent-blush), var(--primary-maple));
  color: #ffffff;
  border-radius: var(--radius-full);
  text-decoration: none;
  font-size: 0.84rem;
  font-weight: 700;
  box-shadow: 0 4px 14px rgba(181, 56, 46, 0.25);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  white-space: nowrap;
}

.btn-surprise-mini:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 18px rgba(181, 56, 46, 0.34);
}

.mobile-menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: 1px solid var(--border-light);
  background: rgba(255, 255, 255, 0.92);
  color: var(--primary-maple);
  font-size: 1.15rem;
  cursor: pointer;
}

@media (min-width: 960px) {
  .mobile-menu-btn {
    display: none;
  }
}

/* Mobile Drawer */
.mobile-drawer-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(18, 22, 36, 0.58);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 9999;
  display: flex;
  flex-direction: column;
  padding: 0.75rem 0.75rem 1.5rem;
}

.mobile-drawer {
  background: #fffdfa;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  padding: 1.25rem 1.1rem 1.4rem;
  box-shadow: var(--shadow-lg);
  max-height: 88vh;
  overflow-y: auto;
  margin-top: 3.6rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.mobile-drawer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--border-subtle);
}

.drawer-title-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.drawer-title {
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--kyoto-indigo);
}

.drawer-sub {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.mobile-drawer-close {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--bg-washi-warm);
  border: none;
  font-size: 0.95rem;
  color: var(--text-secondary);
  cursor: pointer;
}

.mobile-links-list {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 0.9rem;
  border-radius: var(--radius-md);
  text-decoration: none;
  background: #ffffff;
  border: 1px solid var(--border-subtle);
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.mobile-nav-link:hover {
  border-color: rgba(181, 56, 46, 0.3);
}

.variant-special {
  background: linear-gradient(135deg, #fff5f7, #fff9f2);
  border-color: rgba(212, 86, 114, 0.32);
}

.variant-special .m-title {
  color: var(--primary-maple-dark);
}

.variant-photos {
  background: #f8fafd;
  border-color: rgba(66, 133, 244, 0.22);
}

.variant-coupon {
  background: #fffcf5;
  border-color: rgba(217, 155, 56, 0.3);
}

.m-icon {
  font-size: 1.25rem;
  flex-shrink: 0;
}

.m-text {
  flex: 1;
  min-width: 0;
}

.m-title {
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--text-main);
}

.m-desc {
  font-size: 0.74rem;
  color: var(--text-muted);
  line-height: 1.35;
}

.m-badge {
  font-size: 0.68rem;
  font-weight: 700;
  padding: 0.15rem 0.5rem;
  border-radius: var(--radius-full);
  background: var(--primary-maple);
  color: #fff;
  flex-shrink: 0;
}

.m-arrow {
  font-size: 0.9rem;
  color: var(--primary-maple);
  font-weight: 700;
}

.mobile-days-quickbar {
  padding: 0.85rem;
  background: var(--bg-washi);
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.quickbar-title {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--text-secondary);
}

.quickbar-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
}

.quick-day-card {
  background: #ffffff;
  border: 1px solid var(--border-subtle);
  border-radius: 10px;
  padding: 0.55rem 0.3rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.quick-day-card:hover {
  border-color: var(--primary-maple);
  background: var(--primary-maple-soft);
}

.card-top-row {
  display: flex;
  align-items: center;
  gap: 0.2rem;
}

.card-day-icon {
  font-size: 0.9rem;
}

.card-day-num {
  font-size: 0.82rem;
  font-weight: 800;
  color: var(--primary-maple);
}

.card-day-spot {
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--text-secondary);
  white-space: nowrap;
}

.mobile-drawer-footer {
  text-align: center;
  font-size: 0.82rem;
  color: var(--accent-blush-dark);
  font-weight: 600;
  padding-top: 0.25rem;
}

.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
