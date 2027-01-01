<template>
  <section id="proposal" class="section-shell proposal" aria-labelledby="proposal-title">
    <div class="proposal__ambient" aria-hidden="true">
      <span class="proposal__glow proposal__glow--left"></span>
      <span class="proposal__glow proposal__glow--right"></span>
    </div>

    <div class="proposal__inner">
      <header class="section-header">
        <span class="eyebrow">{{ PROPOSAL_COPY.eyebrow }}</span>
        <h2 id="proposal-title">{{ PROPOSAL_COPY.title }}</h2>
        <p>{{ PROPOSAL_COPY.subtitle }}</p>
      </header>

      <div class="proposal__progress" role="group" aria-label="求婚驚喜進度">
        <div
          class="proposal__track"
          role="progressbar"
          :aria-valuenow="step"
          aria-valuemin="1"
          :aria-valuemax="PROPOSAL_STEPS.length"
        >
          <span class="proposal__bar" :style="{ width: `${stepProgress}%` }"></span>
        </div>

        <ol class="proposal__steps">
          <li
            v-for="(item, index) in PROPOSAL_STEPS"
            :key="item.id"
            class="proposal__step"
            :class="{
              'is-active': step >= index + 1,
              'is-current': step === index + 1
            }"
            :aria-current="step === index + 1 ? 'step' : undefined"
          >
            <button
              type="button"
              class="proposal__step-btn"
              :disabled="index + 1 > maxUnlockedStep"
              @click="goToStep(index + 1)"
            >
              <span class="proposal__step-num">{{ index + 1 }}</span>
              <span class="proposal__step-label">{{ item.label }}</span>
            </button>
          </li>
        </ol>
      </div>

      <div class="proposal__card">
        <template v-if="step === 1">
          <h3>Step 1｜打開心裡話</h3>
          <p class="proposal__lead">點一下，讓我想對妳說的心裡話慢慢展開。</p>

          <div class="proposal__actions">
            <button
              v-if="!letterOpened"
              type="button"
              class="btn btn--primary"
              @click="revealLetter"
            >
              打開專屬妳的信
            </button>
          </div>

          <transition name="letter-reveal">
            <div v-if="letterOpened" class="proposal__letter-wrap">
              <blockquote class="proposal__letter">
                {{ PROPOSAL_COPY.letterBody }}
              </blockquote>
              <button type="button" class="btn btn--primary" @click="goToStep(2)">
                前往下一步：收集勇氣 →
              </button>
            </div>
          </transition>
        </template>

        <template v-else-if="step === 2">
          <h3>Step 2｜收集勇氣</h3>
          <p class="proposal__lead">
            把愛心滑桿往右推，等勇氣滿滿時，就能看到我藏在心裡的驚喜。
          </p>

          <div class="proposal__slider">
            <input
              v-model.number="courage"
              type="range"
              min="0"
              max="100"
              step="1"
              aria-label="勇氣值滑桿"
              :style="sliderStyle"
              @input="handleCourage"
            />
            <span class="proposal__slider-value">{{ courage }}%</span>
          </div>

          <p class="proposal__hint" aria-live="polite">
            現在的勇氣值：{{ courageMessage }}
          </p>

          <div v-if="courage >= 100" class="proposal__actions">
            <button type="button" class="btn btn--primary" @click="goToStep(3)">
              揭開最後的驚喜 →
            </button>
          </div>
        </template>

        <template v-else>
          <h3>Step 3｜我要跟妳說</h3>
          <p class="proposal__lead">{{ PROPOSAL_COPY.proposalLead }}</p>

          <div class="proposal__ring" role="img" aria-label="求婚戒指與浪漫符號">
            <span class="proposal__ring-main" aria-hidden="true">💍</span>
            <span class="proposal__ring-heart" aria-hidden="true">💖</span>
            <span class="proposal__ring-spark proposal__ring-spark--a" aria-hidden="true">✦</span>
            <span class="proposal__ring-spark proposal__ring-spark--b" aria-hidden="true">✦</span>
          </div>

          <p class="proposal__question">{{ PROPOSAL_COPY.question }}</p>

          <div class="proposal__answers">
            <button type="button" class="btn btn--primary" @click="acceptProposal">
              當然願意，牽你一輩子！
            </button>
            <button type="button" class="btn btn--secondary" @click="playfulDecline">
              欸～再撐一下下，想多被你告白幾次！
            </button>
          </div>

          <transition name="letter-reveal">
            <p v-if="replyMessage" class="proposal__reply" aria-live="polite">
              {{ replyMessage }}
            </p>
          </transition>
        </template>
      </div>
    </div>

    <div v-if="confettiPieces.length" class="proposal__confetti" aria-hidden="true">
      <span
        v-for="piece in confettiPieces"
        :key="piece.id"
        class="proposal__confetti-piece"
        :style="piece.style"
      ></span>
    </div>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, ref } from 'vue';
import { getCourageMessage, PROPOSAL_COPY, PROPOSAL_STEPS } from '../data/proposal';

const step = ref(1);
const maxUnlockedStep = ref(1);
const letterOpened = ref(false);
const courage = ref(0);
const replyMessage = ref('');
const confettiPieces = ref([]);

const timers = new Set();

const schedule = (fn, delay) => {
  const id = window.setTimeout(() => {
    timers.delete(id);
    fn();
  }, delay);
  timers.add(id);
  return id;
};

const stepProgress = computed(() => {
  const ratio = (step.value - 1) / (PROPOSAL_STEPS.length - 1);
  return Math.round(Math.min(Math.max(ratio, 0), 1) * 100);
});

const sliderStyle = computed(() => {
  const value = Number(courage.value) || 0;
  return {
    background: `linear-gradient(90deg, var(--primary) 0%, #f5a3c2 ${value}%, rgba(216, 74, 124, 0.14) ${value}%, rgba(216, 74, 124, 0.14) 100%)`
  };
});

const courageMessage = computed(() => getCourageMessage(courage.value));

const goToStep = (targetStep) => {
  if (targetStep <= maxUnlockedStep.value) {
    step.value = targetStep;
  }
};

const revealLetter = () => {
  letterOpened.value = true;
  maxUnlockedStep.value = Math.max(maxUnlockedStep.value, 2);
};

const handleCourage = () => {
  if (courage.value >= 100 && maxUnlockedStep.value < 3) {
    maxUnlockedStep.value = 3;
    schedule(() => {
      if (step.value === 2 && courage.value >= 100) {
        step.value = 3;
      }
    }, 1800);
  }
};

const launchConfetti = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const palettes = [
    'linear-gradient(135deg, #d84a7c, #f48fb1)',
    'linear-gradient(135deg, #f8bbd0, #fce4ec)',
    'linear-gradient(135deg, #c7956d, #f3d6b8)'
  ];

  confettiPieces.value = Array.from({ length: 64 }, (_, index) => ({
    id: `${Date.now()}-${index}`,
    style: {
      left: `${Math.random() * 100}%`,
      background: palettes[index % palettes.length],
      animationDelay: `${(Math.random() * 0.9).toFixed(2)}s`,
      animationDuration: `${(3.6 + Math.random() * 1.8).toFixed(2)}s`,
      '--confetti-drift': `${Math.round(-40 + Math.random() * 80)}px`
    }
  }));

  schedule(() => {
    confettiPieces.value = [];
  }, 5600);
};

const acceptProposal = () => {
  replyMessage.value = PROPOSAL_COPY.yesReply;
  launchConfetti();
};

const playfulDecline = () => {
  replyMessage.value = PROPOSAL_COPY.gentleReply;
};

onBeforeUnmount(() => {
  timers.forEach((id) => window.clearTimeout(id));
  timers.clear();
});
</script>

<style scoped>
.proposal__ambient {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: var(--layer-section-bg);
}

.proposal__glow {
  position: absolute;
  width: clamp(220px, 32vw, 380px);
  height: clamp(220px, 32vw, 380px);
  border-radius: 50%;
  filter: blur(56px);
  opacity: 0.5;
}

.proposal__glow--left {
  top: -12%;
  left: -8%;
  background: radial-gradient(circle, rgba(249, 192, 214, 0.72), transparent 70%);
}

.proposal__glow--right {
  bottom: -15%;
  right: -8%;
  background: radial-gradient(circle, rgba(243, 214, 184, 0.65), transparent 70%);
}

.proposal__inner {
  position: relative;
  z-index: var(--layer-section-content);
  max-width: 720px;
  margin: 0 auto;
  display: grid;
  gap: 2rem;
}

.proposal__progress {
  display: grid;
  gap: 1.1rem;
}

.proposal__track {
  position: relative;
  height: 6px;
  border-radius: var(--radius-pill);
  background: rgba(216, 74, 124, 0.14);
  overflow: hidden;
}

.proposal__bar {
  position: absolute;
  inset: 0 auto 0 0;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--primary), #f095b6);
  transition: width 0.45s cubic-bezier(0.4, 0, 0.2, 1);
}

.proposal__steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  list-style: none;
}

.proposal__step-btn {
  width: 100%;
  display: grid;
  justify-items: center;
  gap: 0.45rem;
  border: none;
  background: none;
  cursor: pointer;
  color: var(--text-muted);
  transition: color 0.25s ease;
}

.proposal__step-btn:disabled {
  cursor: default;
  opacity: 0.55;
}

.proposal__step-num {
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  border: 1px solid var(--border-strong);
  background: rgba(255, 255, 255, 0.85);
  display: grid;
  place-items: center;
  font-family: var(--font-serif);
  font-weight: 700;
  font-size: 0.95rem;
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
}

.proposal__step.is-active .proposal__step-btn {
  color: var(--primary-dark);
}

.proposal__step.is-active .proposal__step-num {
  background: var(--primary-soft);
  border-color: var(--primary);
}

.proposal__step.is-current .proposal__step-num {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  border-color: transparent;
  color: #fff;
  box-shadow: 0 8px 20px rgba(216, 74, 124, 0.3);
}

.proposal__step-label {
  font-size: 0.84rem;
  font-weight: 500;
  letter-spacing: 0.04em;
}

.proposal__card {
  padding: clamp(2rem, 5vw, 3.2rem);
  border-radius: 28px;
  background: var(--surface-elevated);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-card);
  display: grid;
  gap: 1.35rem;
  text-align: center;
}

.proposal__card h3 {
  font-size: clamp(1.3rem, 2.5vw, 1.65rem);
  color: var(--primary-dark);
}

.proposal__lead {
  color: var(--text-body);
  max-width: 48ch;
  margin: 0 auto;
  line-height: 1.85;
}

.proposal__actions {
  display: flex;
  justify-content: center;
}

.proposal__letter-wrap {
  display: grid;
  gap: 1.25rem;
  justify-items: center;
}

.proposal__letter {
  padding: clamp(1.35rem, 3vw, 1.8rem);
  border-radius: 20px;
  background: rgba(252, 238, 243, 0.55);
  border: 1px solid var(--border-subtle);
  font-family: var(--font-serif);
  font-size: 1.08rem;
  line-height: 1.9;
  color: var(--text-dark);
  max-width: 46ch;
}

.proposal__slider {
  display: grid;
  gap: 0.75rem;
  justify-items: center;
  max-width: 420px;
  width: 100%;
  margin: 0.4rem auto 0;
}

.proposal__slider input[type='range'] {
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  height: 12px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-subtle);
  cursor: pointer;
}

.proposal__slider input[type='range']:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 4px;
}

.proposal__slider input[type='range']::-webkit-slider-thumb {
  appearance: none;
  -webkit-appearance: none;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  border: 3px solid #fff;
  box-shadow: 0 4px 14px rgba(216, 74, 124, 0.35);
}

.proposal__slider input[type='range']::-moz-range-thumb {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  border: 3px solid #fff;
  box-shadow: 0 4px 14px rgba(216, 74, 124, 0.35);
}

.proposal__slider-value {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary-dark);
}

.proposal__hint {
  color: var(--text-muted);
  font-size: 0.95rem;
}

.proposal__ring {
  position: relative;
  width: 168px;
  height: 168px;
  margin: 0.25rem auto;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 50% 35%, #fff, rgba(249, 200, 218, 0.36));
  border: 1px solid var(--border-subtle);
  box-shadow: 0 20px 50px rgba(216, 74, 124, 0.2);
}

.proposal__ring-main {
  font-size: 4rem;
  line-height: 1;
}

.proposal__ring-heart {
  position: absolute;
  bottom: 18px;
  right: 22px;
  font-size: 1.65rem;
}

.proposal__ring-spark {
  position: absolute;
  color: var(--accent-gold);
  font-size: 1.1rem;
}

.proposal__ring-spark--a {
  top: 22px;
  left: 28px;
}

.proposal__ring-spark--b {
  top: 32px;
  right: 30px;
}

@media (prefers-reduced-motion: no-preference) {
  .proposal__ring {
    animation: ringFloat 5s ease-in-out infinite;
  }
}

.proposal__question {
  font-family: var(--font-serif);
  font-size: clamp(1.45rem, 3vw, 2rem);
  font-weight: 700;
  color: var(--text-dark);
  letter-spacing: 0.04em;
}

.proposal__answers {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.85rem;
}

.proposal__reply {
  padding: 1rem 1.4rem;
  border-radius: 18px;
  background: rgba(252, 238, 243, 0.72);
  border: 1px solid var(--border-strong);
  font-family: var(--font-serif);
  font-size: 1.08rem;
  color: var(--primary-dark);
  max-width: 44ch;
  margin: 0 auto;
}

.letter-reveal-enter-active,
.letter-reveal-leave-active {
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.letter-reveal-enter-from,
.letter-reveal-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

.proposal__confetti {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: var(--layer-floating-ui);
  overflow: hidden;
}

.proposal__confetti-piece {
  position: absolute;
  top: -16px;
  width: 10px;
  height: 16px;
  border-radius: 3px;
  animation-name: confettiFall;
  animation-timing-function: ease-in;
  animation-fill-mode: forwards;
}

@keyframes ringFloat {
  0%,
  100% {
    transform: translateY(-4px);
  }
  50% {
    transform: translateY(5px);
  }
}

@keyframes confettiFall {
  0% {
    transform: translate3d(0, 0, 0) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translate3d(var(--confetti-drift, 0px), 105vh, 0) rotate(520deg);
    opacity: 0;
  }
}
</style>
