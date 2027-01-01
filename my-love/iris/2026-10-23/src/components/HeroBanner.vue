<template>
  <section class="hero-section">
    <div class="hero-ambient" aria-hidden="true">
      <div class="ambient-wash wash-maple"></div>
      <div class="ambient-wash wash-ginkgo"></div>
    </div>

    <div class="container hero-content">
      <!-- Editorial Eyebrow -->
      <p class="hero-eyebrow animate-enter">
        <span class="eyebrow-line" aria-hidden="true"></span>
        <span>HAPPY BIRTHDAY TO YEN-YU • 2026.10.23</span>
        <span class="eyebrow-line" aria-hidden="true"></span>
      </p>

      <!-- Main Title -->
      <h1 class="hero-title font-serif animate-enter animate-enter-delay-1">
        2026 關西初秋浪漫之旅
        <span class="hero-subtitle font-display">Kansai Journey • 承哲 &amp; 彥伃</span>
      </h1>

      <!-- Poetic Dedication -->
      <blockquote class="hero-quote font-serif animate-enter animate-enter-delay-2">
        「把京都悠遠的茶香古街、伊根蔚藍的海浪、琵琶湖的湖光山色，以及我們彼此的甜蜜笑聲，<br class="desktop-break" />
        化作這張飛往日本的來回機票，送給最特別的妳。」
      </blockquote>

      <!-- Clean Metadata Strip -->
      <dl class="hero-meta-strip animate-enter animate-enter-delay-2">
        <div class="meta-cell">
          <dt>生日禮物</dt>
          <dd>贊助彥伃來回機票（承哲 贈）</dd>
        </div>
        <div class="meta-divider" aria-hidden="true"></div>
        <div class="meta-cell">
          <dt>旅行日期</dt>
          <dd>2026/10/08 (四) ～ 10/13 (二)</dd>
        </div>
        <div class="meta-divider" aria-hidden="true"></div>
        <div class="meta-cell">
          <dt>甜蜜同遊</dt>
          <dd>彥伃 • 承哲 兩人專屬旅程</dd>
        </div>
      </dl>

      <!-- Milestone Navigation Cards -->
      <div class="hero-milestones animate-enter animate-enter-delay-3">
        <a href="#itinerary" class="milestone-card">
          <div class="ms-eyebrow">關西旅行足跡</div>
          <div class="ms-value font-display">
            6<span class="ms-unit-inline">天</span>5<span class="ms-unit-inline">夜</span>
          </div>
          <div class="ms-caption">2026/10/08 ～ 10/13 圓滿回憶</div>
          <div class="ms-action">
            <span>瀏覽每日行程</span>
            <span class="ms-arrow" aria-hidden="true">→</span>
          </div>
        </a>

        <a href="#birthday-card" class="milestone-card milestone-birthday">
          <div class="ms-eyebrow">10/23 彥伃生日</div>
          <div class="ms-value font-display is-blush">10/23</div>
          <div class="ms-caption">手寫卡片與滿滿生日祝福</div>
          <div class="ms-action is-blush">
            <span>閱讀生日情書</span>
            <span class="ms-arrow" aria-hidden="true">→</span>
          </div>
        </a>

        <a href="#flight" class="milestone-card">
          <div class="ms-eyebrow">精彩跨城巡禮</div>
          <div class="ms-value font-serif ms-value-cities">大阪・京都・滋賀</div>
          <div class="ms-caption">心齋橋 • 宇治 • 伊根 • USJ</div>
          <div class="ms-action">
            <span>查看專屬登機證</span>
            <span class="ms-arrow" aria-hidden="true">→</span>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Editorial hero section for the 2026 Kansai birthday journal
</script>

<style scoped>
.hero-section {
  position: relative;
  min-height: 86vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 7.5rem 0 4.5rem;
  overflow: hidden;
}

.hero-ambient {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.ambient-wash {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
}

.wash-maple {
  width: 460px;
  height: 460px;
  background: radial-gradient(circle, rgba(181, 56, 46, 0.16), transparent 70%);
  top: -110px;
  left: -80px;
}

.wash-ginkgo {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(217, 155, 56, 0.16), transparent 70%);
  bottom: -100px;
  right: -80px;
}

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
}

/* Editorial Eyebrow */
.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.9rem;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: var(--primary-maple);
  margin-bottom: 1.5rem;
}

.eyebrow-line {
  width: 32px;
  height: 1px;
  background: rgba(181, 56, 46, 0.4);
}

/* Title */
.hero-title {
  font-size: 2.35rem;
  font-weight: 900;
  color: var(--kyoto-indigo);
  line-height: 1.24;
  letter-spacing: 0.03em;
  margin-bottom: 1.4rem;
}

@media (min-width: 768px) {
  .hero-title {
    font-size: 3.45rem;
  }
}

.hero-subtitle {
  display: block;
  margin-top: 0.55rem;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--primary-maple);
  letter-spacing: 0.06em;
}

@media (min-width: 768px) {
  .hero-subtitle {
    font-size: 1.7rem;
  }
}

/* Quote */
.hero-quote {
  font-size: 1.02rem;
  line-height: 1.95;
  color: var(--text-secondary);
  max-width: 700px;
  margin: 0 auto 2.25rem;
}

@media (min-width: 768px) {
  .hero-quote {
    font-size: 1.14rem;
  }
}

.desktop-break {
  display: none;
}

@media (min-width: 768px) {
  .desktop-break {
    display: inline;
  }
}

/* Metadata Strip */
.hero-meta-strip {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.9rem 1.5rem;
  padding: 0.9rem 1.75rem;
  margin: 0 auto 2.75rem;
  background: rgba(255, 253, 249, 0.88);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.meta-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
}

.meta-cell dt {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--text-muted);
}

.meta-cell dd {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--kyoto-indigo);
}

.meta-divider {
  display: none;
  width: 1px;
  height: 28px;
  background: var(--border-subtle);
}

@media (min-width: 768px) {
  .meta-divider {
    display: block;
  }
}

/* Milestones */
.hero-milestones {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.15rem;
  max-width: 940px;
  margin: 0 auto;
}

@media (min-width: 680px) {
  .hero-milestones {
    grid-template-columns: repeat(3, 1fr);
  }
}

.milestone-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.55rem 1.35rem 1.25rem;
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  text-decoration: none;
  color: inherit;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.milestone-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: rgba(181, 56, 46, 0.32);
}

.milestone-birthday {
  background: linear-gradient(155deg, #ffffff 0%, #fdf1f4 100%);
  border-color: rgba(212, 86, 114, 0.28);
}

.milestone-birthday:hover {
  border-color: rgba(212, 86, 114, 0.5);
}

.ms-eyebrow {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  margin-bottom: 0.65rem;
}

.ms-value {
  font-size: 2.35rem;
  font-weight: 900;
  color: var(--primary-maple);
  line-height: 1.15;
  margin-bottom: 0.45rem;
}

.ms-value-cities {
  font-size: 1.55rem;
  font-weight: 800;
  padding: 0.35rem 0;
  color: var(--kyoto-indigo);
}

.ms-unit-inline {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text-secondary);
  margin: 0 0.18rem;
}

.ms-value.is-blush {
  color: var(--accent-blush);
}

.ms-caption {
  font-size: 0.84rem;
  color: var(--text-secondary);
  margin-bottom: 1rem;
}

.ms-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding-top: 0.7rem;
  border-top: 1px solid var(--border-subtle);
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--primary-maple);
}

.ms-action.is-blush {
  color: var(--accent-blush-dark);
  border-top-color: rgba(212, 86, 114, 0.18);
}

.ms-arrow {
  transition: transform 0.2s ease;
}

.milestone-card:hover .ms-arrow {
  transform: translateX(4px);
}

@media (max-width: 640px) {
  .hero-section {
    padding: 6.25rem 0 3rem;
    min-height: auto;
  }

  .hero-eyebrow {
    font-size: 0.7rem;
    letter-spacing: 0.14em;
    gap: 0.55rem;
  }

  .eyebrow-line {
    width: 18px;
  }

  .hero-title {
    font-size: 1.9rem;
  }

  .hero-subtitle {
    font-size: 1.1rem;
  }

  .hero-meta-strip {
    width: 100%;
    padding: 0.85rem 1rem;
    gap: 0.75rem;
  }
}
</style>
