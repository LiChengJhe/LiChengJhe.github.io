<template>
  <section id="birthday-card" class="birthday-card-section">
    <div class="container">
      <!-- Section Header -->
      <div class="section-title-wrap">
        <span class="section-tag">Birthday Letter</span>
        <h2 class="section-title">承哲寫給彥伃的生日卡片</h2>
        <p class="section-desc">
          回憶 6 天 5 夜的關西足跡 • 在 10/23 這一天獻給最親愛的壽星女孩
        </p>
      </div>

      <!-- Fine Stationery Letter Container -->
      <div class="card-wrapper">
        <!-- Interactive Wax Seal -->
        <div class="envelope-accent">
          <button
            type="button"
            class="wax-seal"
            :aria-expanded="isLetterExpanded"
            :title="isLetterExpanded ? '點擊收合信件' : '點擊展開信件'"
            @click="toggleLetterFold"
          >
            <span class="wax-icon" aria-hidden="true">💌</span>
            <span class="wax-date font-display">10/23</span>
            <span class="wax-name font-serif">彥伃</span>
          </button>
        </div>

        <article class="letter-sheet">
          <!-- Subtle Corner Ornaments -->
          <span class="corner-mark top-left" aria-hidden="true">✦</span>
          <span class="corner-mark top-right" aria-hidden="true">✦</span>
          <span class="corner-mark bottom-left" aria-hidden="true">✦</span>
          <span class="corner-mark bottom-right" aria-hidden="true">✦</span>

          <!-- Letter Header -->
          <header class="letter-header">
            <div class="letter-badge-row">
              <span
                v-for="badge in birthdayLetterMeta.badges"
                :key="badge.label"
                class="badge"
                :class="badge.variant"
              >
                {{ badge.label }}
              </span>
            </div>
            <h3 class="letter-salutation font-serif">{{ birthdayLetterMeta.salutation }}</h3>
            <p class="letter-wishes-highlight font-display">
              {{ birthdayLetterMeta.wishesHighlight }}
            </p>
          </header>

          <!-- Collapsible Letter Body -->
          <div v-show="isLetterExpanded" class="letter-content font-serif">
            <p
              v-for="(paragraph, idx) in birthdayLetterMeta.openingParagraphs"
              :key="idx"
              class="letter-p indent"
            >
              {{ paragraph }}
            </p>

            <!-- Memory Highlights -->
            <div class="trip-memory-box">
              <div class="memory-box-title">
                <span aria-hidden="true">📸</span>
                <strong>{{ birthdayLetterMeta.memoryBoxTitle }}</strong>
              </div>
              <ul class="memory-list">
                <li v-for="memory in letterMemories" :key="memory.place">
                  <button
                    type="button"
                    class="memory-item-btn"
                    :title="`查看 Day 0${memory.dayNumber} 行程`"
                    @click="jumpToDay(memory.dayNumber)"
                  >
                    <span class="mem-icon" aria-hidden="true">{{ memory.icon }}</span>
                    <span class="mem-text">
                      <strong>{{ memory.place }}：</strong>{{ memory.text }}
                    </span>
                    <span class="mem-jump-chip font-display">
                      Day 0{{ memory.dayNumber }} →
                    </span>
                  </button>
                </li>
              </ul>
            </div>

            <p class="letter-p indent">{{ birthdayLetterMeta.middleParagraph }}</p>

            <!-- Next Trip Promise -->
            <div class="letter-callout callout-rose">
              <div class="callout-heading">{{ birthdayLetterMeta.nextTripPromise.heading }}</div>
              <p>
                {{ birthdayLetterMeta.nextTripPromise.lead }}<strong>{{ birthdayLetterMeta.nextTripPromise.emphasis }}</strong>
              </p>
              <p>{{ birthdayLetterMeta.nextTripPromise.body }}</p>
            </div>

            <p class="letter-p indent">{{ birthdayLetterMeta.birthdayWishParagraph }}</p>

            <!-- Proposal Confession -->
            <div class="letter-callout callout-gold">
              <div class="callout-heading">{{ birthdayLetterMeta.proposalConfession.heading }}</div>
              <p>{{ birthdayLetterMeta.proposalConfession.lead }}</p>
              <p>
                {{ birthdayLetterMeta.proposalConfession.bodyPrefix }}<strong>{{ birthdayLetterMeta.proposalConfession.emphasis }}</strong>
              </p>
            </div>

            <p class="letter-p bold-promise">{{ birthdayLetterMeta.closingPromise }}</p>

            <!-- Signature Block -->
            <footer class="letter-footer">
              <div class="stamp-box">
                <span aria-hidden="true">🌸</span>
                <span>{{ birthdayLetterMeta.signature.stampText }}</span>
              </div>
              <div class="signature-info">
                <div class="sig-title">{{ birthdayLetterMeta.signature.role }}</div>
                <div class="sig-name font-display">{{ birthdayLetterMeta.signature.name }}</div>
                <div class="sig-date">{{ birthdayLetterMeta.signature.date }}</div>
              </div>
            </footer>
          </div>

          <!-- Sweet Promise Coupons -->
          <section class="coupons-section" aria-label="專屬甜蜜約定券">
            <h4 class="coupons-title font-serif">
              <span aria-hidden="true">✈️</span> 承哲送給彥伃的「專屬甜蜜約定券」
            </h4>
            <div class="coupons-grid">
              <div
                v-for="(coupon, index) in birthdayCoupons"
                :key="coupon.id"
                class="coupon-card"
                :class="{ 'coupon-redeemed': coupon.redeemed }"
              >
                <div class="coupon-icon" aria-hidden="true">{{ coupon.icon }}</div>
                <div class="coupon-details">
                  <div class="coupon-title">{{ coupon.title }}</div>
                  <div class="coupon-desc">{{ coupon.description }}</div>
                  <div class="coupon-expiry">{{ coupon.expiry }}</div>
                </div>
                <div class="coupon-action">
                  <span v-if="coupon.redeemed" class="stamp-badge">
                    <span aria-hidden="true">💮</span>
                    <span>已核准兌換</span>
                  </span>
                  <button
                    v-else
                    type="button"
                    class="btn btn-blush-soft btn-sm"
                    @click="redeemCoupon(index)"
                  >
                    點擊兌換
                  </button>
                </div>
              </div>
            </div>
          </section>

          <!-- Heart Counter & Controls -->
          <div class="card-interaction-bar">
            <div class="heart-counter" aria-live="polite">
              <span class="animate-heart" aria-hidden="true">💖</span>
              <span>
                已累積 <strong>{{ heartCount }}</strong> 顆愛心送給壽星彥伃
              </span>
            </div>
            <div class="interaction-buttons">
              <button type="button" class="btn btn-primary btn-sm" @click="addHeart">
                <span aria-hidden="true">💖</span>
                <span>送出愛心祝福 (+1)</span>
              </button>
              <button type="button" class="btn btn-outline btn-sm" @click="toggleLetterFold">
                {{ isLetterExpanded ? '收起卡片' : '閱讀完整卡片' }}
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { BirthdayCoupon } from '../types'
import {
  birthdayLetterMeta,
  letterMemories,
  initialBirthdayCoupons,
} from '../data/birthdayLetter'
import { useDayNavigation, scrollToSection } from '../composables/useDayNavigation'
import { triggerHeartBurst } from '../utils/confetti'

const { jumpToDay } = useDayNavigation()

const isLetterExpanded = ref(true)
const heartCount = ref(520)
const birthdayCoupons = ref<BirthdayCoupon[]>(
  initialBirthdayCoupons.map((coupon) => ({ ...coupon }))
)

function toggleLetterFold() {
  isLetterExpanded.value = !isLetterExpanded.value
  if (!isLetterExpanded.value) {
    scrollToSection('birthday-card')
  }
}

function addHeart(event?: MouseEvent) {
  heartCount.value += 1
  if (event && typeof window !== 'undefined') {
    const x = event.clientX / window.innerWidth
    const y = event.clientY / window.innerHeight
    triggerHeartBurst(x, y)
  } else {
    triggerHeartBurst()
  }
}

function redeemCoupon(index: number) {
  birthdayCoupons.value[index].redeemed = true
  addHeart()
}
</script>

<style scoped>
.birthday-card-section {
  padding: 5rem 0;
  scroll-margin-top: 4.5rem;
  background: linear-gradient(
    180deg,
    rgba(250, 246, 240, 0) 0%,
    rgba(253, 242, 238, 0.72) 50%,
    rgba(250, 246, 240, 0) 100%
  );
}

.card-wrapper {
  max-width: 840px;
  margin: 0 auto;
  position: relative;
}

/* Wax Seal */
.envelope-accent {
  display: flex;
  justify-content: center;
  margin-bottom: -30px;
  position: relative;
  z-index: 10;
}

.wax-seal {
  width: 68px;
  height: 68px;
  background: radial-gradient(circle at 32% 32%, #d9564a, #9e2724 65%, #6d1919);
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  box-shadow: 0 10px 26px rgba(134, 34, 27, 0.4), inset 0 2px 5px rgba(255, 255, 255, 0.35);
  cursor: pointer;
  border: 2.5px solid #f4c2a1;
  transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease;
}

.wax-seal:hover {
  transform: scale(1.07) rotate(4deg);
  box-shadow: 0 14px 32px rgba(134, 34, 27, 0.5);
}

.wax-icon {
  font-size: 1.05rem;
  line-height: 1;
}

.wax-date {
  font-size: 0.66rem;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: 0.04em;
}

.wax-name {
  font-size: 0.6rem;
  font-weight: 700;
  line-height: 1.15;
  opacity: 0.94;
}

/* Fine Stationery Sheet */
.letter-sheet {
  background: #fffefb;
  border: 1px solid rgba(196, 152, 114, 0.35);
  border-radius: var(--radius-xl);
  padding: 3.75rem 2.75rem 2.5rem;
  position: relative;
  box-shadow: 0 22px 56px rgba(74, 52, 38, 0.09), 0 2px 8px rgba(74, 52, 38, 0.04);
}

.corner-mark {
  position: absolute;
  font-size: 0.95rem;
  color: rgba(196, 152, 114, 0.55);
  user-select: none;
}

.corner-mark.top-left { top: 18px; left: 20px; }
.corner-mark.top-right { top: 18px; right: 20px; }
.corner-mark.bottom-left { bottom: 18px; left: 20px; }
.corner-mark.bottom-right { bottom: 18px; right: 20px; }

/* Letter Header */
.letter-header {
  text-align: center;
  border-bottom: 1px dashed rgba(196, 152, 114, 0.42);
  padding-bottom: 1.75rem;
  margin-bottom: 2.25rem;
}

.letter-badge-row {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 0.95rem;
}

.letter-salutation {
  font-size: 1.7rem;
  font-weight: 800;
  color: var(--kyoto-indigo);
  margin-bottom: 0.4rem;
}

.letter-wishes-highlight {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-maple);
  letter-spacing: 0.03em;
}

/* Letter Content */
.letter-content {
  color: #3a2e27;
  font-size: 1.03rem;
  line-height: 2.02;
}

.letter-p {
  margin-bottom: 1.25rem;
}

.letter-p.indent {
  text-indent: 2em;
}

/* Trip Memory Box */
.trip-memory-box {
  background: var(--bg-washi);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  margin: 1.85rem 0;
}

.memory-box-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.04rem;
  color: var(--kyoto-indigo);
  margin-bottom: 1rem;
}

.memory-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.memory-item-btn {
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.7rem 0.85rem;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  background: transparent;
  text-align: left;
  font-family: inherit;
  font-size: 0.95rem;
  line-height: 1.75;
  color: #3a2e27;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.memory-item-btn:hover {
  background: #ffffff;
  border-color: rgba(181, 56, 46, 0.22);
  transform: translateX(3px);
}

.mem-icon {
  font-size: 1.2rem;
  flex-shrink: 0;
  margin-top: 2px;
}

.mem-text {
  flex: 1;
}

.mem-jump-chip {
  align-self: flex-start;
  margin-top: 3px;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--primary-maple);
  background: var(--primary-maple-soft);
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius-full);
  white-space: nowrap;
  flex-shrink: 0;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.memory-item-btn:hover .mem-jump-chip {
  background: var(--primary-maple);
  color: #ffffff;
}

/* Callout Blocks */
.letter-callout {
  border-radius: var(--radius-lg);
  padding: 1.25rem 1.45rem;
  margin: 1.6rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.callout-heading {
  font-weight: 800;
  font-size: 1.02rem;
}

.callout-rose {
  background: linear-gradient(135deg, #fff5f7, #fff9f5);
  border: 1px solid rgba(212, 86, 114, 0.28);
  border-left: 4px solid var(--accent-blush);
  color: #6b2330;
}

.callout-gold {
  background: linear-gradient(135deg, #fffaf0, #fff4f6);
  border: 1px solid rgba(217, 155, 56, 0.38);
  border-left: 4px solid var(--accent-ginkgo);
  color: #64231b;
}

.bold-promise {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--primary-maple-dark);
  background: var(--primary-maple-soft);
  padding: 1rem 1.35rem;
  border-radius: var(--radius-md);
  border-left: 4px solid var(--primary-maple);
}

/* Signature */
.letter-footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: 2.25rem;
  padding-top: 1.65rem;
  border-top: 1px dashed rgba(196, 152, 114, 0.42);
  flex-wrap: wrap;
  gap: 1.25rem;
}

.stamp-box {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  border: 1.5px solid rgba(181, 56, 46, 0.45);
  padding: 0.35rem 0.9rem;
  border-radius: var(--radius-sm);
  color: var(--primary-maple-dark);
  font-size: 0.84rem;
  font-weight: 700;
  transform: rotate(-2.5deg);
}

.signature-info {
  text-align: right;
}

.sig-title {
  font-size: 0.86rem;
  color: var(--text-secondary);
}

.sig-name {
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--primary-maple);
  margin: 0.15rem 0;
}

.sig-date {
  font-size: 0.82rem;
  color: var(--text-muted);
}

/* Coupons */
.coupons-section {
  margin-top: 2.5rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border-subtle);
}

.coupons-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--kyoto-indigo);
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.coupons-grid {
  display: grid;
  gap: 0.85rem;
}

.coupon-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: #ffffff;
  border: 1.5px dashed rgba(196, 152, 114, 0.55);
  border-radius: var(--radius-lg);
  padding: 1.1rem 1.3rem;
}

.coupon-card.coupon-redeemed {
  background: linear-gradient(135deg, #fff9fa, #fffdf8);
  border-style: solid;
  border-color: rgba(212, 86, 114, 0.35);
}

.coupon-icon {
  font-size: 1.75rem;
  flex-shrink: 0;
}

.coupon-details {
  flex: 1;
}

.coupon-title {
  font-weight: 700;
  color: var(--kyoto-indigo);
  font-size: 0.98rem;
}

.coupon-desc {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.55;
  margin: 0.2rem 0;
}

.coupon-expiry {
  font-size: 0.74rem;
  color: var(--primary-maple);
  font-weight: 600;
}

.stamp-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.28rem;
  background: var(--accent-blush-soft);
  color: var(--accent-blush-dark);
  border: 1px solid rgba(212, 86, 114, 0.35);
  padding: 0.3rem 0.75rem;
  border-radius: var(--radius-full);
  font-size: 0.78rem;
  font-weight: 700;
  transform: rotate(-3deg);
  white-space: nowrap;
}

/* Interaction Bar */
.card-interaction-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 2rem;
  padding: 0.95rem 1.25rem;
  background: var(--bg-washi);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  flex-wrap: wrap;
  gap: 0.85rem;
}

.heart-counter {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.92rem;
  color: var(--text-main);
}

.heart-counter strong {
  color: var(--primary-maple);
  font-size: 1.12rem;
}

.interaction-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

@media (max-width: 640px) {
  .birthday-card-section {
    padding: 3.5rem 0;
  }

  .letter-sheet {
    padding: 3.1rem 1.15rem 1.75rem;
    border-radius: var(--radius-lg);
  }

  .letter-salutation {
    font-size: 1.35rem;
  }

  .letter-content {
    font-size: 0.96rem;
    line-height: 1.88;
  }

  .trip-memory-box {
    padding: 1rem;
  }

  .memory-item-btn {
    flex-wrap: wrap;
    padding: 0.55rem;
  }

  .coupon-card {
    flex-direction: column;
    align-items: flex-start;
  }

  .signature-info {
    width: 100%;
    text-align: left;
  }
}
</style>
