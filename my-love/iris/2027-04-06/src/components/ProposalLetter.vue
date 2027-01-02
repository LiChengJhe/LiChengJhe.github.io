<script setup lang="ts">
import { ref } from 'vue'
import { Heart, MailOpen, Sparkles } from 'lucide-vue-next'
import { LIFELONG_VOWS, PROPOSAL_LETTER } from '@/data/proposalData'

const isOpened = ref(false)
</script>

<template>
  <section id="letter" class="section letter-section">
    <div class="container">
      <div class="section-header">
        <p class="section-eyebrow">A Letter For Iris</p>
        <h2 class="section-title">寫給妳的求婚手寫信</h2>
        <p class="section-subtitle">
          有些話想好好放進信裡，讓未來的每一天都能翻開重讀。
        </p>
        <div class="divider-ornament" aria-hidden="true">
          <MailOpen :size="14" />
        </div>
      </div>

      <div v-if="!isOpened" class="envelope-stage">
        <button
          type="button"
          class="envelope-card"
          aria-label="拆開承哲寫給彥伃的求婚信"
          @click="isOpened = true"
        >
          <span class="envelope-flap" aria-hidden="true"></span>
          <span class="wax-seal pulse-soft" aria-hidden="true">
            <Heart :size="24" />
          </span>
          <span class="envelope-title">{{ PROPOSAL_LETTER.envelopeTitle }}</span>
          <span class="envelope-hint">{{ PROPOSAL_LETTER.envelopeHint }}</span>
        </button>
      </div>

      <div v-else class="letter-paper">
        <div class="letter-inner">
          <p class="letter-date">{{ PROPOSAL_LETTER.signatureDate }}</p>
          <p class="letter-salutation">{{ PROPOSAL_LETTER.salutation }}</p>

          <p
            v-for="(paragraph, index) in PROPOSAL_LETTER.paragraphs"
            :key="index"
            class="letter-paragraph"
          >
            {{ paragraph }}
          </p>

          <div class="vows-block">
            <div class="vows-header">
              <Sparkles :size="16" />
              <span>給妳的三個一生承諾</span>
            </div>
            <div class="vows-grid">
              <div v-for="vow in LIFELONG_VOWS" :key="vow.number" class="vow-card">
                <span class="vow-number">{{ vow.number }}</span>
                <h3 class="vow-title">{{ vow.title }}</h3>
                <p class="vow-detail">{{ vow.detail }}</p>
              </div>
            </div>
          </div>

          <p class="letter-closing">{{ PROPOSAL_LETTER.closing }}</p>

          <div class="letter-signature">
            <span class="sig-role">{{ PROPOSAL_LETTER.signatureRole }}</span>
            <span class="sig-name">{{ PROPOSAL_LETTER.signatureName }}</span>
            <span class="sig-date">{{ PROPOSAL_LETTER.signatureDate }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.envelope-stage {
  display: flex;
  justify-content: center;
}

.envelope-card {
  position: relative;
  width: min(100%, 540px);
  min-height: 310px;
  padding: 3rem 2rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border-strong);
  background: linear-gradient(180deg, #fffdf9 0%, #f8efe6 100%);
  box-shadow: var(--shadow-elevated);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.35s ease, box-shadow 0.35s ease;
}

.envelope-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 32px 76px rgba(42, 33, 32, 0.16);
}

.envelope-flap {
  position: absolute;
  top: 0;
  inset-inline: 0;
  height: 115px;
  background: linear-gradient(180deg, rgba(184, 139, 88, 0.14), rgba(184, 139, 88, 0.03));
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  border-bottom: 1px solid var(--color-border);
}

.wax-seal {
  position: relative;
  z-index: 2;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #cf7483, #964451);
  color: #fffaf6;
  display: grid;
  place-items: center;
  box-shadow:
    0 10px 24px rgba(150, 68, 81, 0.35),
    inset 0 2px 6px rgba(255, 255, 255, 0.3);
}

.envelope-title {
  position: relative;
  z-index: 2;
  font-family: var(--font-serif);
  font-size: 1.55rem;
  font-weight: 700;
  color: var(--color-ink);
  letter-spacing: 0.08em;
}

.envelope-hint {
  position: relative;
  z-index: 2;
  font-size: 0.92rem;
  color: var(--color-muted);
}

.letter-paper {
  max-width: 780px;
  margin-inline: auto;
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-elevated);
  padding: clamp(1.75rem, 5vw, 3.75rem);
  animation: reveal-up 0.65s ease both;
}

.letter-inner {
  position: relative;
}

.letter-date {
  font-family: var(--font-display);
  font-size: 0.85rem;
  letter-spacing: 0.16em;
  color: var(--color-gold);
  margin: 0 0 1.25rem;
}

.letter-salutation {
  font-family: var(--font-serif);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--color-ink);
  margin: 0 0 1.5rem;
}

.letter-paragraph {
  font-size: 1.03rem;
  line-height: 2;
  color: var(--color-ink-soft);
  margin: 0 0 1.35rem;
}

.vows-block {
  margin-block: 2.25rem;
  padding: clamp(1.25rem, 3vw, 2rem);
  background: var(--color-surface-tinted);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.vows-header {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-serif);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-rose-deep);
  margin-bottom: 1.25rem;
}

.vows-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.1rem;
}

.vow-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 1.1rem;
}

.vow-number {
  font-family: var(--font-editorial);
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--color-gold);
  display: block;
  margin-bottom: 0.35rem;
}

.vow-title {
  font-family: var(--font-serif);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--color-ink);
  margin: 0 0 0.45rem;
}

.vow-detail {
  font-size: 0.86rem;
  line-height: 1.7;
  color: var(--color-muted);
  margin: 0;
}

.letter-closing {
  font-family: var(--font-serif);
  font-size: 1.08rem;
  font-weight: 600;
  color: var(--color-ink);
  line-height: 1.9;
  margin: 0 0 2.25rem;
}

.letter-signature {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--color-border);
}

.sig-role {
  font-size: 0.88rem;
  color: var(--color-muted);
}

.sig-name {
  font-family: var(--font-serif);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--color-rose-deep);
}

.sig-date {
  font-size: 0.84rem;
  color: var(--color-gold);
  letter-spacing: 0.08em;
}

@media (max-width: 760px) {
  .vows-grid {
    grid-template-columns: 1fr;
  }
}
</style>
