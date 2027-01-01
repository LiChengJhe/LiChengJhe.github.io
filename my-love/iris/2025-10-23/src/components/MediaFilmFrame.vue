<template>
  <figure class="film-frame" :style="{ maxWidth }" :aria-label="label">
    <div class="film-frame__inner">
      <video
        :src="src"
        autoplay
        muted
        loop
        playsinline
        controls
        preload="metadata"
      ></video>
      <span v-if="hint" class="film-frame__hint">{{ hint }}</span>
    </div>
  </figure>
</template>

<script setup>
defineProps({
  src: {
    type: String,
    required: true
  },
  label: {
    type: String,
    default: '回憶影片'
  },
  hint: {
    type: String,
    default: ''
  },
  maxWidth: {
    type: String,
    default: '540px'
  }
});
</script>

<style scoped>
.film-frame {
  width: 100%;
  margin: 0.5rem auto 0;
  padding: 0.5rem;
  border-radius: 26px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.92), rgba(252, 240, 245, 0.86));
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-card);
}

.film-frame__inner {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  background: #22101d;
}

.film-frame__inner video {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.film-frame__hint {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 0.3rem 0.82rem;
  border-radius: var(--radius-pill);
  background: rgba(43, 23, 36, 0.72);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #fff;
  font-size: 0.78rem;
  letter-spacing: 0.06em;
  pointer-events: none;
}
</style>
