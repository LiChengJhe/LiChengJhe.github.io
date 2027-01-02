<script setup lang="ts">
import { computed, ref } from 'vue'
import { Gem, Heart, Sparkles } from 'lucide-vue-next'
import { PROPOSAL_MOMENT } from '@/data/proposalData'
import { launchProposalCelebration } from '@/utils/confetti'

const boxOpened = ref(false)
const accepted = ref(false)
const hesitateCount = ref(0)

const currentHesitateReply = computed(() => {
  if (hesitateCount.value === 0) return ''
  const idx = (hesitateCount.value - 1) % PROPOSAL_MOMENT.hesitateReplies.length
  return PROPOSAL_MOMENT.hesitateReplies[idx]
})

const handleOpenBox = () => {
  boxOpened.value = true
}

const handleAccept = () => {
  accepted.value = true
  launchProposalCelebration()
}

const handleHesitate = () => {
  hesitateCount.value += 1
}
</script>

<template>
  <section id="proposal" class="section proposal-section">
    <div class="container">
      <div class="proposal-stage">
        <p class="section-eyebrow">{{ PROPOSAL_MOMENT.eyebrow }}</p>

        <!-- Step 1: Ring Box Reveal -->
        <div v-if="!boxOpened" class="ring-box-intro">
          <div class="ring-emblem float-gentle" aria-hidden="true">
            <Gem :size="44" />
          </div>
          <h2 class="proposal-title">屬於我們的最重要一問</h2>
          <p class="proposal-lead">{{ PROPOSAL_MOMENT.promptBeforeOpen }}</p>
          <button type="button" class="btn-open-box" @click="handleOpenBox">
            <Sparkles :size="18" />
            <span>{{ PROPOSAL_MOMENT.openBoxLabel }}</span>
          </button>
        </div>

        <!-- Step 2: The Question -->
        <div v-else-if="!accepted" class="question-panel">
          <div class="ring-emblem is-lit pulse-soft" aria-hidden="true">
            <Gem :size="46" />
          </div>
          <h2 class="proposal-title">{{ PROPOSAL_MOMENT.questionHeading }}</h2>
          <p class="proposal-english">{{ PROPOSAL_MOMENT.questionSub }}</p>

          <div class="proposal-actions">
            <button type="button" class="btn-yes" @click="handleAccept">
              <Heart :size="19" />
              <span>{{ PROPOSAL_MOMENT.yesButton }}</span>
            </button>
            <button type="button" class="btn-hesitate" @click="handleHesitate">
              {{ PROPOSAL_MOMENT.hesitateButton }}
            </button>
          </div>

          <p
            v-if="currentHesitateReply"
            class="hesitate-reply"
            role="status"
            aria-live="polite"
          >
            {{ currentHesitateReply }}
          </p>
        </div>

        <!-- Step 3: She Said Yes Keepsake Certificate -->
        <div v-else class="accepted-panel">
          <div class="certificate-badge">
            <Heart :size="20" />
            <span>FOREVER BEGINS · 2027.04.06</span>
          </div>
          <h2 class="accepted-title">{{ PROPOSAL_MOMENT.acceptedTitle }}</h2>
          <p class="accepted-subtitle">{{ PROPOSAL_MOMENT.acceptedSubtitle }}</p>

          <div class="certificate-card">
            <div class="certificate-names">
              <span>承哲 Cheng-Jhe</span>
              <span class="ampersand">&amp;</span>
              <span>彥伃 Iris</span>
            </div>
            <p class="certificate-quote">{{ PROPOSAL_MOMENT.acceptedQuote }}</p>
            <p class="certificate-date">Engaged on April 6, 2027</p>
          </div>

          <button
            type="button"
            class="btn-replay"
            @click="launchProposalCelebration"
          >
            <Sparkles :size="17" />
            <span>{{ PROPOSAL_MOMENT.replayFireworks }}</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.proposal-stage {
  max-width: 780px;
  margin-inline: auto;
  text-align: center;
  padding: clamp(2.75rem, 6vw, 4.75rem) clamp(1.5rem, 5vw, 3.5rem);
  border-radius: var(--radius-lg);
  background: linear-gradient(160deg, #fffdf9 0%, #fbf0ec 55%, #f7ece2 100%);
  border: 1px solid var(--color-border-strong);
  box-shadow: var(--shadow-elevated);
}

.ring-emblem {
  width: 96px;
  height: 96px;
  margin: 0 auto 1.6rem;
  border-radius: 50%;
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  color: var(--color-gold);
  display: grid;
  place-items: center;
  box-shadow: var(--shadow-card);
}

.ring-emblem.is-lit {
  color: var(--color-rose);
  background: radial-gradient(circle at 35% 30%, #ffffff, #fae8ea);
}

.proposal-title {
  font-family: var(--font-serif);
  font-size: clamp(1.85rem, 4vw, 2.75rem);
  font-weight: 700;
  color: var(--color-ink);
  margin: 0 0 0.85rem;
  line-height: 1.3;
}

.proposal-lead {
  color: var(--color-ink-soft);
  font-size: 1.03rem;
  margin: 0 auto 2rem;
  max-width: 30rem;
}

.proposal-english {
  font-family: var(--font-editorial);
  font-style: italic;
  font-size: clamp(1.15rem, 2.2vw, 1.4rem);
  color: var(--color-rose);
  margin: 0 0 2.25rem;
}

.btn-open-box,
.btn-yes,
.btn-replay {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 1rem 2.15rem;
  border-radius: var(--radius-pill);
  border: none;
  background: var(--color-rose);
  color: #ffffff;
  font-size: 1.02rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: pointer;
  box-shadow: 0 12px 28px rgba(184, 93, 107, 0.32);
  transition:
    background-color 0.25s ease,
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.btn-open-box:hover,
.btn-yes:hover,
.btn-replay:hover {
  background: var(--color-rose-deep);
  transform: translateY(-2px);
  box-shadow: 0 16px 34px rgba(150, 68, 81, 0.38);
}

.proposal-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.btn-hesitate {
  padding: 0.95rem 1.7rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border-strong);
  background: rgba(255, 255, 255, 0.85);
  color: var(--color-ink-soft);
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    border-color 0.25s ease,
    color 0.25s ease,
    transform 0.2s ease;
}

.btn-hesitate:hover {
  border-color: var(--color-gold);
  color: var(--color-ink);
  transform: translateY(-1px);
}

.hesitate-reply {
  margin: 1.6rem auto 0;
  max-width: 32rem;
  padding: 0.95rem 1.35rem;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid var(--color-border);
  color: var(--color-rose-deep);
  font-size: 0.96rem;
  font-weight: 500;
  animation: reveal-up 0.35s ease both;
}

.accepted-panel {
  animation: reveal-up 0.55s ease both;
}

.certificate-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-display);
  font-size: 0.82rem;
  letter-spacing: 0.2em;
  color: var(--color-rose-deep);
  margin-bottom: 0.9rem;
}

.accepted-title {
  font-family: var(--font-editorial);
  font-size: clamp(2.5rem, 6vw, 3.8rem);
  font-weight: 700;
  color: var(--color-ink);
  margin: 0 0 0.75rem;
  line-height: 1.1;
}

.accepted-subtitle {
  color: var(--color-ink-soft);
  font-size: 1.04rem;
  margin: 0 0 2rem;
}

.certificate-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-md);
  padding: clamp(1.5rem, 4vw, 2.5rem);
  margin-bottom: 2rem;
  box-shadow: var(--shadow-soft);
}

.certificate-names {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  font-family: var(--font-serif);
  font-size: clamp(1.25rem, 2.6vw, 1.65rem);
  font-weight: 700;
  color: var(--color-ink);
  margin-bottom: 1rem;
}

.ampersand {
  font-family: var(--font-editorial);
  font-style: italic;
  font-size: 1.9rem;
  color: var(--color-gold);
}

.certificate-quote {
  font-family: var(--font-serif);
  font-size: 1.05rem;
  color: var(--color-rose-deep);
  margin: 0 0 0.85rem;
}

.certificate-date {
  font-family: var(--font-editorial);
  font-size: 0.98rem;
  letter-spacing: 0.14em;
  color: var(--color-muted);
  margin: 0;
}
</style>
