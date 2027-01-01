<template>
  <div class="ambient-glow" aria-hidden="true">
    <span class="ambient-glow__orb ambient-glow__orb--rose"></span>
    <span class="ambient-glow__orb ambient-glow__orb--gold"></span>
  </div>
</template>

<style scoped>
.ambient-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: var(--layer-section-bg);
}

.ambient-glow__orb {
  position: absolute;
  width: clamp(230px, 34vw, 420px);
  height: clamp(230px, 34vw, 420px);
  border-radius: 50%;
  filter: blur(64px);
  opacity: 0.52;
}

.ambient-glow__orb--rose {
  top: -15%;
  left: -8%;
  background: radial-gradient(circle, rgba(246, 186, 210, 0.72), transparent 70%);
}

.ambient-glow__orb--gold {
  bottom: -18%;
  right: -8%;
  background: radial-gradient(circle, rgba(242, 214, 182, 0.66), transparent 70%);
}
</style>
