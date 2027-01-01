<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero__grid">
      <div class="hero__content fade-up">
        <p class="hero__salutation">To {{ nickname }}</p>

        <h2 id="hero-title" class="hero__title">
          <span class="hero__title-line">我們的紀念日，</span>
          <span class="hero__title-line hero__title-line--accent">值得把未來裝進驚喜裡</span>
        </h2>

        <div class="hero__metrics" role="list" aria-label="重要紀念時間">
          <div class="hero__metric" role="listitem">
            <span class="hero__metric-label">我們已經認識</span>
            <strong class="hero__metric-value">{{ knownDuration }}</strong>
          </div>
          <div class="hero__metric" role="listitem">
            <span class="hero__metric-label">成為戀人</span>
            <strong class="hero__metric-value">{{ togetherDuration }}</strong>
          </div>
        </div>

        <blockquote class="hero__letter">
          <p>謝謝妳，陪我把普通的日子過成一頁一頁值得收藏的故事。</p>
          <p>從剛認識的心動，到後來每一次並肩前進，我都越來越確定妳有多重要。</p>
          <p>
            今天我把這些回憶重新整理成一段旅程，想陪妳從頭再走一次，然後在故事的最後，把我真正想說的未來也一起交給妳。
          </p>
        </blockquote>

        <p class="hero__signature">—— 永遠站在妳這邊的 {{ signature }}</p>

        <div class="hero__cta">
          <button type="button" class="hero__cta-btn" @click="$emit('start-journey')">
            <span>開啟專屬紀念日旅程</span>
            <span class="mdi mdi-arrow-right" aria-hidden="true"></span>
          </button>
          <p class="hero__cta-note">
            點下按鈕後，我們就從故事的起點，一路走到我為妳準備的驚喜。
          </p>
        </div>
      </div>

      <HeroMemoryShowcase class="hero__showcase fade-up" />
    </div>
  </section>
</template>

<script setup>
import HeroMemoryShowcase from './HeroMemoryShowcase.vue';
import { useDateDurations } from '../composables/useDateDurations';

defineProps({
  nickname: {
    type: String,
    default: '彥伃'
  },
  signature: {
    type: String,
    default: '承哲'
  }
});

defineEmits(['start-journey']);

const { knownDuration, togetherDuration } = useDateDurations();
</script>

<style scoped>
.hero {
  position: relative;
  border-radius: var(--radius-lg);
  padding: clamp(1.45rem, 3.6vw, 2.65rem);
  background: var(--surface-paper);
  border: 1px solid var(--border-subtle);
  box-shadow:
    var(--shadow-elevated),
    inset 0 1px 0 var(--border-highlight);
  backdrop-filter: blur(10px);
}

.hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(260px, 0.88fr);
  gap: clamp(1.6rem, 4vw, 3rem);
  align-items: center;
}

.hero__content {
  display: grid;
  gap: 1.05rem;
}

.hero__salutation {
  font-family: var(--font-display);
  font-style: italic;
  font-size: 1.18rem;
  letter-spacing: 0.08em;
  color: var(--accent-rose);
}

.hero__title {
  display: grid;
  gap: 0.2rem;
  font-size: clamp(1.45rem, 1.05rem + 1.6vw, 2.1rem);
  font-weight: 700;
  line-height: 1.34;
  letter-spacing: 0.03em;
  color: var(--ink-primary);
}

.hero__title-line--accent {
  color: var(--accent-rose-deep);
}

.hero__metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
}

.hero__metric {
  display: grid;
  gap: 0.25rem;
  padding: 0.85rem 1.05rem;
  border-radius: var(--radius-sm);
  background: var(--surface-tint);
  border: 1px solid var(--border-subtle);
}

.hero__metric-label {
  font-size: 0.8rem;
  letter-spacing: 0.06em;
  color: var(--ink-muted);
}

.hero__metric-value {
  font-family: var(--font-serif);
  font-size: clamp(1.05rem, 0.96rem + 0.45vw, 1.25rem);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--accent-rose-deep);
  letter-spacing: 0.03em;
}

.hero__letter {
  display: grid;
  gap: 0.72rem;
  padding: 0.15rem 0 0.15rem 1.1rem;
  border-inline-start: 2px solid var(--accent-rose-soft);
  font-family: var(--font-serif);
  font-size: clamp(0.98rem, 0.94rem + 0.22vw, 1.06rem);
  line-height: 1.9;
  color: var(--ink-secondary);
  text-wrap: pretty;
}

.hero__signature {
  font-family: var(--font-serif);
  font-size: 0.96rem;
  letter-spacing: 0.05em;
  color: var(--ink-primary);
}

.hero__cta {
  display: grid;
  justify-items: start;
  gap: 0.65rem;
  padding-top: 0.25rem;
}

.hero__cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.92rem 1.85rem;
  border: none;
  border-radius: var(--radius-pill);
  background: linear-gradient(135deg, var(--accent-rose), var(--accent-rose-deep));
  color: #fff;
  font-weight: 600;
  font-size: 0.96rem;
  letter-spacing: 0.06em;
  cursor: pointer;
  box-shadow: var(--shadow-accent);
  transition: transform 0.22s ease, box-shadow 0.22s ease, filter 0.22s ease;
}

.hero__cta-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 34px rgba(196, 70, 112, 0.36);
  filter: brightness(1.04);
}

.hero__cta-btn:active {
  transform: translateY(0);
}

.hero__cta-btn .mdi {
  font-size: 1.15rem;
  transition: transform 0.22s ease;
}

.hero__cta-btn:hover .mdi {
  transform: translateX(3px);
}

.hero__cta-note {
  font-size: 0.84rem;
  line-height: 1.6;
  color: var(--ink-muted);
}

.hero__showcase {
  animation-delay: 0.14s;
}

@media (max-width: 860px) {
  .hero__grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .hero__showcase {
    max-width: 480px;
    margin-inline: auto;
  }
}

@media (max-width: 640px) {
  .hero {
    border-radius: var(--radius-md);
    padding: 1.45rem 1.15rem;
  }

  .hero__letter {
    padding-inline-start: 0.9rem;
  }

  .hero__cta {
    justify-items: stretch;
  }

  .hero__cta-btn {
    justify-content: center;
  }
}
</style>
