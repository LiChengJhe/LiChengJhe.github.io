<template>
  <section id="proposal" class="section-shell proposal" aria-labelledby="proposal-title">
    <AmbientGlow />

    <div class="proposal__inner">
      <SectionHeader
        :eyebrow="PROPOSAL_COPY.eyebrow"
        :title="PROPOSAL_COPY.title"
        :subtitle="PROPOSAL_COPY.subtitle"
        heading-id="proposal-title"
        compact
      />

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
        <transition name="step-fade" mode="out-in">
          <div v-if="step === 1" key="step-1" class="proposal__stage">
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
          </div>

          <div v-else-if="step === 2" key="step-2" class="proposal__stage">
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
          </div>

          <div v-else key="step-3" class="proposal__stage">
            <h3>Step 3｜我要跟妳說</h3>
            <p class="proposal__lead">{{ PROPOSAL_COPY.proposalLead }}</p>

            <div class="proposal__ring" role="img" aria-label="求婚戒指與浪漫徽章">
              <svg
                class="proposal__ring-svg"
                viewBox="0 0 120 120"
                width="96"
                height="96"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="ringGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#e8c39e" />
                    <stop offset="50%" stop-color="#c49365" />
                    <stop offset="100%" stop-color="#a57147" />
                  </linearGradient>
                  <linearGradient id="diamondRose" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#fff7fa" />
                    <stop offset="55%" stop-color="#f7b7cf" />
                    <stop offset="100%" stop-color="#d14576" />
                  </linearGradient>
                </defs>
                <!-- Diamond -->
                <polygon
                  points="60,16 74,30 60,44 46,30"
                  fill="url(#diamondRose)"
                  stroke="#9f2d57"
                  stroke-width="1.4"
                />
                <path
                  d="M46,30 L74,30 M60,16 L54,30 L60,44 L66,30 Z"
                  fill="none"
                  stroke="rgba(255,255,255,0.8)"
                  stroke-width="1"
                />
                <!-- Ring Band -->
                <circle
                  cx="60"
                  cy="72"
                  r="28"
                  fill="none"
                  stroke="url(#ringGold)"
                  stroke-width="6.5"
                />
                <circle
                  cx="60"
                  cy="72"
                  r="28"
                  fill="none"
                  stroke="rgba(255,255,255,0.55)"
                  stroke-width="1.2"
                  stroke-dasharray="28 150"
                />
                <!-- Subtle Heart Accent -->
                <path
                  d="M60 66 C60 63.5 56.5 62 55 64.5 C53.5 67 56.5 70 60 73 C63.5 70 66.5 67 65 64.5 C63.5 62 60 63.5 60 66 Z"
                  fill="#d14576"
                  opacity="0.88"
                />
              </svg>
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
          </div>
        </transition>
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
import AmbientGlow from './AmbientGlow.vue';
import SectionHeader from './SectionHeader.vue';
import { useConfetti } from '../composables/useConfetti';
import { getCourageMessage, PROPOSAL_COPY, PROPOSAL_STEPS } from '../data/proposal';

const step = ref(1);
const maxUnlockedStep = ref(1);
const letterOpened = ref(false);
const courage = ref(0);
const replyMessage = ref('');

const { pieces: confettiPieces, launch: launchConfetti } = useConfetti();

let autoAdvanceTimerId = null;

const stepProgress = computed(() => {
  const ratio = (step.value - 1) / (PROPOSAL_STEPS.length - 1);
  return Math.round(Math.min(Math.max(ratio, 0), 1) * 100);
});

const sliderStyle = computed(() => {
  const value = Number(courage.value) || 0;
  return {
    background: `linear-gradient(90deg, var(--primary) 0%, #f5a3c2 ${value}%, rgba(209, 69, 118, 0.14) ${value}%, rgba(209, 69, 118, 0.14) 100%)`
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
    if (autoAdvanceTimerId) window.clearTimeout(autoAdvanceTimerId);
    autoAdvanceTimerId = window.setTimeout(() => {
      if (step.value === 2 && courage.value >= 100) {
        step.value = 3;
      }
      autoAdvanceTimerId = null;
    }, 1800);
  }
};

const acceptProposal = () => {
  replyMessage.value = PROPOSAL_COPY.yesReply;
  launchConfetti();
};

const playfulDecline = () => {
  replyMessage.value = PROPOSAL_COPY.gentleReply;
};

onBeforeUnmount(() => {
  if (autoAdvanceTimerId) {
    window.clearTimeout(autoAdvanceTimerId);
    autoAdvanceTimerId = null;
  }
});
</script>

<style scoped>
.proposal__inner {
  position: relative;
  z-index: var(--layer-section-content);
  max-width: 720px;
  margin: 0 auto;
  display: grid;
  gap: 2.1rem;
}

.proposal__progress {
  display: grid;
  gap: 1.1rem;
}

.proposal__track {
  position: relative;
  height: 6px;
  border-radius: var(--radius-pill);
  background: rgba(209, 69, 118, 0.13);
  overflow: hidden;
}

.proposal__bar {
  position: absolute;
  inset: 0 auto 0 0;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--accent-gold), var(--primary));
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
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  border: 1px solid var(--border-strong);
  background: rgba(255, 255, 255, 0.88);
  display: grid;
  place-items: center;
  font-family: var(--font-serif);
  font-weight: 700;
  font-size: 0.96rem;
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
  box-shadow: 0 8px 20px rgba(209, 69, 118, 0.3);
}

.proposal__step-label {
  font-size: 0.84rem;
  font-weight: 500;
  letter-spacing: 0.04em;
}

.proposal__card {
  padding: clamp(2.1rem, 5vw, 3.3rem);
  border-radius: 28px;
  background: linear-gradient(165deg, #ffffff, #fff9fb);
  border: 1px solid var(--border-gold);
  box-shadow: var(--shadow-card);
  text-align: center;
}

.proposal__stage {
  display: grid;
  gap: 1.35rem;
}

.proposal__stage h3 {
  font-size: clamp(1.32rem, 2.5vw, 1.68rem);
  color: var(--primary-dark);
}

.proposal__lead {
  color: var(--text-body);
  max-width: 48ch;
  margin: 0 auto;
  line-height: 1.88;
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
  padding: clamp(1.35rem, 3vw, 1.85rem);
  border-radius: 20px;
  background: linear-gradient(145deg, rgba(252, 238, 243, 0.65), rgba(255, 250, 248, 0.72));
  border: 1px solid var(--border-gold);
  font-family: var(--font-serif);
  font-size: 1.08rem;
  line-height: 1.95;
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
  box-shadow: 0 4px 14px rgba(209, 69, 118, 0.35);
}

.proposal__slider input[type='range']::-moz-range-thumb {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  border: 3px solid #fff;
  box-shadow: 0 4px 14px rgba(209, 69, 118, 0.35);
}

.proposal__slider-value {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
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
  background: radial-gradient(circle at 50% 32%, #ffffff, rgba(249, 200, 218, 0.34));
  border: 1px solid var(--border-gold);
  box-shadow:
    0 20px 50px rgba(209, 69, 118, 0.18),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
}

.proposal__ring-svg {
  display: block;
  filter: drop-shadow(0 8px 16px rgba(159, 45, 87, 0.18));
}

.proposal__ring-spark {
  position: absolute;
  color: var(--accent-gold);
  font-size: 1.05rem;
}

.proposal__ring-spark--a {
  top: 22px;
  left: 26px;
}

.proposal__ring-spark--b {
  top: 32px;
  right: 28px;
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
  padding: 1rem 1.45rem;
  border-radius: 18px;
  background: rgba(252, 238, 243, 0.72);
  border: 1px solid var(--border-strong);
  font-family: var(--font-serif);
  font-size: 1.08rem;
  color: var(--primary-dark);
  max-width: 44ch;
  margin: 0 auto;
}

.step-fade-enter-active,
.step-fade-leave-active,
.letter-reveal-enter-active,
.letter-reveal-leave-active {
  transition: opacity 0.32s ease, transform 0.32s ease;
}

.step-fade-enter-from,
.step-fade-leave-to,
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
