<template>
  <section id="timeline" class="section-shell timeline" aria-labelledby="timeline-title">
    <header class="section-header">
      <span class="eyebrow">Our Journey</span>
      <h2 id="timeline-title">我們的浪漫航線</h2>
      <p>從第一次心動，到每一次緊握，這條光軌串起了我們的回憶。</p>
    </header>

    <div class="timeline__track">
      <ol class="timeline__list">
        <li
          v-for="event in TIMELINE_EVENTS"
          :key="event.id"
          :ref="registerElement"
          class="timeline-item"
          :style="{ '--accent': event.accent }"
        >
          <div class="timeline-item__marker" aria-hidden="true">
            <span class="timeline-item__dot"></span>
          </div>

          <article class="timeline-card">
            <div class="timeline-card__story">
              <header class="timeline-card__meta-row">
                <span class="timeline-card__date">{{ event.year }} · {{ event.month }}</span>
                <span class="timeline-card__location">{{ event.location }}</span>
              </header>

              <span class="timeline-card__badge">{{ event.badge }}</span>

              <h3 class="timeline-card__title">{{ event.title }}</h3>
              <p class="timeline-card__desc">{{ event.description }}</p>
              <blockquote class="timeline-card__quote">{{ event.quote }}</blockquote>

              <ul class="timeline-card__chips" aria-label="關鍵字">
                <li v-for="chip in event.keywords" :key="chip">{{ chip }}</li>
              </ul>
            </div>

            <div v-if="event.links?.length" class="timeline-card__preview-wrap">
              <a
                class="link-preview"
                :href="event.links[0].url"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`開啟 ${event.links[0].label}`"
              >
                <div class="link-preview__media">
                  <img
                    v-if="event.image"
                    :src="event.image"
                    :alt="event.title"
                    loading="lazy"
                  />
                  <span v-else class="link-preview__fallback" aria-hidden="true">🔗</span>
                </div>

                <div class="link-preview__body">
                  <span class="link-preview__tag">浪漫回顧</span>
                  <h4 class="link-preview__title">{{ event.links[0].label }}</h4>
                  <p v-if="event.photoCaption" class="link-preview__caption">
                    {{ event.photoCaption }}
                  </p>
                  <span class="link-preview__cta" aria-hidden="true">開啟專屬頁 ↗</span>
                </div>
              </a>
            </div>
          </article>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup>
import { TIMELINE_EVENTS } from '../data/timeline';
import { useScrollReveal } from '../composables/useScrollReveal';

const { registerElement } = useScrollReveal('timeline-item--visible');
</script>

<style scoped>
.timeline__track {
  position: relative;
  z-index: var(--layer-section-content);
}

.timeline__list {
  position: relative;
  list-style: none;
  display: grid;
  gap: clamp(1.8rem, 3.5vw, 2.6rem);
  padding-left: clamp(1.8rem, 3.5vw, 2.8rem);
}

.timeline__list::before {
  content: '';
  position: absolute;
  top: 0.75rem;
  bottom: 0.75rem;
  left: 9px;
  width: 2px;
  background: linear-gradient(
    180deg,
    rgba(216, 74, 124, 0.12),
    rgba(216, 74, 124, 0.45) 20%,
    rgba(216, 74, 124, 0.45) 80%,
    rgba(216, 74, 124, 0.12)
  );
}

.timeline-item {
  position: relative;
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.55s ease, transform 0.55s ease;
}

.timeline-item--visible {
  opacity: 1;
  transform: translateY(0);
}

.timeline-item__marker {
  position: absolute;
  left: calc(-1 * clamp(1.8rem, 3.5vw, 2.8rem));
  top: 1.85rem;
  width: 20px;
  height: 20px;
  display: grid;
  place-items: center;
}

.timeline-item__dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--accent, var(--primary));
  border: 3px solid #fff;
  box-shadow: 0 0 0 4px rgba(216, 74, 124, 0.18);
}

.timeline-card {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(260px, 0.85fr);
  gap: clamp(1.4rem, 3vw, 2.2rem);
  padding: clamp(1.5rem, 3.2vw, 2.2rem);
  border-radius: var(--radius-card);
  background: var(--surface-elevated);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-card);
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.timeline-card:hover {
  box-shadow: var(--shadow-elevated);
}

.timeline-card__story {
  display: grid;
  gap: 0.75rem;
  align-content: start;
}

.timeline-card__meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.45rem 0.9rem;
}

.timeline-card__date {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary-dark);
}

.timeline-card__location {
  font-size: 0.86rem;
  color: var(--text-muted);
}

.timeline-card__badge {
  justify-self: start;
  font-family: var(--font-serif);
  font-size: 0.76rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--primary-dark);
  background: var(--primary-soft);
  padding: 0.22rem 0.75rem;
  border-radius: var(--radius-pill);
}

.timeline-card__title {
  font-size: clamp(1.3rem, 2.2vw, 1.55rem);
  color: var(--text-dark);
}

.timeline-card__desc {
  color: var(--text-body);
  font-size: 0.95rem;
  line-height: 1.8;
}

.timeline-card__quote {
  padding: 0.65rem 1rem;
  border-left: 3px solid var(--accent, var(--primary));
  background: rgba(252, 238, 243, 0.55);
  border-radius: 0 12px 12px 0;
  color: var(--primary-dark);
  font-family: var(--font-serif);
  font-size: 0.98rem;
  line-height: 1.65;
}

.timeline-card__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  margin-top: 0.25rem;
}

.timeline-card__chips li {
  padding: 0.28rem 0.8rem;
  border-radius: var(--radius-pill);
  background: rgba(216, 74, 124, 0.08);
  color: var(--primary-dark);
  font-size: 0.82rem;
}

.timeline-card__preview-wrap {
  display: flex;
}

.link-preview {
  display: flex;
  flex-direction: column;
  width: 100%;
  border-radius: 20px;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--border-subtle);
  box-shadow: 0 10px 26px rgba(82, 34, 62, 0.06);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.link-preview:hover,
.link-preview:focus-visible {
  transform: translateY(-3px);
  border-color: var(--border-strong);
  box-shadow: 0 16px 36px rgba(169, 50, 94, 0.14);
  outline: none;
}

.link-preview__media {
  position: relative;
  aspect-ratio: 16 / 10;
  background: #f6e7ee;
  overflow: hidden;
}

.link-preview__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s ease;
}

.link-preview:hover .link-preview__media img {
  transform: scale(1.04);
}

.link-preview__fallback {
  display: grid;
  place-items: center;
  height: 100%;
  font-size: 2rem;
}

.link-preview__body {
  padding: 1.1rem 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  flex: 1;
}

.link-preview__tag {
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--primary);
}

.link-preview__title {
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--text-dark);
}

.link-preview__caption {
  font-size: 0.88rem;
  color: var(--text-muted);
  line-height: 1.6;
}

.link-preview__cta {
  margin-top: auto;
  padding-top: 0.5rem;
  align-self: flex-end;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--primary-dark);
}

@media (max-width: 820px) {
  .timeline-card {
    grid-template-columns: 1fr;
  }

  .timeline-card__preview-wrap {
    order: -1;
  }
}

@media (max-width: 560px) {
  .timeline__list {
    padding-left: 1.4rem;
  }

  .timeline__list::before {
    left: 6px;
  }

  .timeline-item__marker {
    left: -1.4rem;
    width: 14px;
  }

  .timeline-item__dot {
    width: 11px;
    height: 11px;
    border-width: 2px;
  }
}
</style>
