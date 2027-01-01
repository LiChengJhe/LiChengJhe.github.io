<template>
  <section id="timeline" class="section-shell timeline" aria-labelledby="timeline-title">
    <SectionHeader
      eyebrow="Our Journey"
      title="我們的浪漫航線"
      subtitle="從第一次心動，到每一次緊握，這條光軌串起了我們的回憶。"
      heading-id="timeline-title"
    />

    <div class="timeline__track">
      <ol class="timeline__list">
        <li
          v-for="(event, index) in TIMELINE_EVENTS"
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
                <span class="timeline-card__chapter">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>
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
                    decoding="async"
                  />
                  <span v-else class="link-preview__fallback" aria-hidden="true">✦</span>
                </div>

                <div class="link-preview__body">
                  <span class="link-preview__tag">浪漫回顧</span>
                  <h4 class="link-preview__title">{{ event.links[0].label }}</h4>
                  <p v-if="event.photoCaption" class="link-preview__caption">
                    {{ event.photoCaption }}
                  </p>
                  <span class="link-preview__cta" aria-hidden="true">
                    開啟專屬頁 <span class="link-preview__arrow">↗</span>
                  </span>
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
import SectionHeader from './SectionHeader.vue';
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
  gap: clamp(1.9rem, 3.6vw, 2.75rem);
  padding-left: clamp(1.9rem, 3.6vw, 2.9rem);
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
    rgba(196, 147, 101, 0.14),
    rgba(209, 69, 118, 0.44) 22%,
    rgba(196, 147, 101, 0.44) 78%,
    rgba(209, 69, 118, 0.12)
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
  left: calc(-1 * clamp(1.9rem, 3.6vw, 2.9rem));
  top: 1.9rem;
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
  box-shadow:
    0 0 0 4px rgba(209, 69, 118, 0.16),
    0 4px 12px rgba(159, 45, 87, 0.2);
}

.timeline-card {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(260px, 0.85fr);
  gap: clamp(1.5rem, 3vw, 2.4rem);
  padding: clamp(1.55rem, 3.2vw, 2.3rem);
  border-radius: var(--radius-card);
  background: var(--surface-elevated);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-card);
  transition: box-shadow 0.3s ease, border-color 0.3s ease;
}

.timeline-card:hover {
  border-color: var(--border-gold);
  box-shadow: var(--shadow-elevated);
}

.timeline-card__story {
  display: grid;
  gap: 0.78rem;
  align-content: start;
}

.timeline-card__meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.45rem 0.85rem;
}

.timeline-card__chapter {
  font-family: var(--font-serif);
  font-size: 0.88rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--accent-gold);
}

.timeline-card__date {
  font-family: var(--font-serif);
  font-size: 1.28rem;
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
  padding: 0.24rem 0.78rem;
  border-radius: var(--radius-pill);
}

.timeline-card__title {
  font-size: clamp(1.32rem, 2.2vw, 1.58rem);
  color: var(--text-dark);
}

.timeline-card__desc {
  color: var(--text-body);
  font-size: 0.95rem;
  line-height: 1.85;
}

.timeline-card__quote {
  position: relative;
  padding: 0.72rem 1.05rem;
  border-left: 2.5px solid var(--accent, var(--primary));
  background: linear-gradient(90deg, rgba(252, 238, 243, 0.72), rgba(255, 250, 248, 0.45));
  border-radius: 0 14px 14px 0;
  color: var(--primary-dark);
  font-family: var(--font-serif);
  font-size: 1rem;
  line-height: 1.7;
}

.timeline-card__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  margin-top: 0.25rem;
}

.timeline-card__chips li {
  padding: 0.26rem 0.8rem;
  border-radius: var(--radius-pill);
  background: rgba(209, 69, 118, 0.075);
  border: 1px solid rgba(209, 69, 118, 0.1);
  color: var(--primary-dark);
  font-size: 0.81rem;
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
  box-shadow: 0 10px 26px rgba(72, 28, 52, 0.06);
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.28s ease,
    border-color 0.28s ease;
}

.link-preview:hover,
.link-preview:focus-visible {
  transform: translateY(-3px);
  border-color: var(--border-strong);
  box-shadow: 0 16px 36px rgba(159, 45, 87, 0.14);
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
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.link-preview:hover .link-preview__media img {
  transform: scale(1.04);
}

.link-preview__fallback {
  display: grid;
  place-items: center;
  height: 100%;
  font-size: 1.8rem;
  color: var(--accent-gold);
}

.link-preview__body {
  padding: 1.15rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.42rem;
  flex: 1;
}

.link-preview__tag {
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--accent-gold);
}

.link-preview__title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text-dark);
}

.link-preview__caption {
  font-size: 0.88rem;
  color: var(--text-muted);
  line-height: 1.65;
}

.link-preview__cta {
  margin-top: auto;
  padding-top: 0.6rem;
  align-self: flex-end;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--primary-dark);
}

.link-preview__arrow {
  display: inline-block;
  transition: transform 0.25s ease;
}

.link-preview:hover .link-preview__arrow {
  transform: translate(2px, -2px);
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
