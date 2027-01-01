<template>
  <dialog
    ref="dialogRef"
    class="lightbox"
    closedby="any"
    aria-labelledby="lightbox-title"
    @close="handleNativeClose"
    @keydown="handleKeydown"
  >
    <div v-if="memory" class="lightbox__panel">
      <button
        type="button"
        class="lightbox__close"
        aria-label="關閉放大視窗"
        autofocus
        @click="close"
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path
            d="M6 6l12 12M18 6L6 18"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
      </button>

      <div class="lightbox__media">
        <transition name="lightbox-photo" mode="out-in">
          <img :key="memory.id" :src="memory.image" :alt="memory.alt" />
        </transition>
      </div>

      <div class="lightbox__body">
        <div class="lightbox__meta">
          <span class="lightbox__counter">
            {{ String(currentIndex + 1).padStart(2, '0') }} / {{ String(total).padStart(2, '0') }}
          </span>
        </div>

        <h1 id="lightbox-title" class="lightbox__title">{{ memory.title }}</h1>
        <p class="lightbox__caption">{{ memory.caption }}</p>

        <div class="lightbox__actions">
          <a
            v-if="memory.link"
            :href="memory.link"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--primary lightbox__link"
          >
            前往完整相簿 ↗
          </a>

          <div class="lightbox__nav" role="group" aria-label="切換回憶照片">
            <button
              type="button"
              class="btn btn--secondary lightbox__nav-btn"
              aria-label="上一張照片"
              @click="$emit('prev')"
            >
              ← 上一張
            </button>
            <button
              type="button"
              class="btn btn--secondary lightbox__nav-btn"
              aria-label="下一張照片"
              @click="$emit('next')"
            >
              下一張 →
            </button>
          </div>
        </div>
      </div>
    </div>
  </dialog>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';

const props = defineProps({
  memory: {
    type: Object,
    default: null
  },
  currentIndex: {
    type: Number,
    default: 0
  },
  total: {
    type: Number,
    default: 0
  }
});

const emit = defineEmits(['close', 'prev', 'next']);
const dialogRef = ref(null);

const close = () => {
  if (dialogRef.value?.open) {
    dialogRef.value.close();
  } else {
    emit('close');
  }
};

const handleNativeClose = () => {
  if (dialogRef.value) {
    dialogRef.value.returnValue = '';
  }
  emit('close');
};

const handleKeydown = (event) => {
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    emit('prev');
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    emit('next');
  }
};

// Fallback light-dismiss for browsers without native <dialog closedby="any">
let cleanupLightDismiss = null;

onMounted(() => {
  const dialog = dialogRef.value;
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

  const isOutside = (event) => {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  let pressedOutside = false;
  const onPointerDown = (event) => {
    pressedOutside = isOutside(event);
  };
  const onPointerUp = (event) => {
    if (pressedOutside && isOutside(event)) {
      dialog.close();
    }
    pressedOutside = false;
  };

  dialog.addEventListener('pointerdown', onPointerDown);
  dialog.addEventListener('pointerup', onPointerUp);
  cleanupLightDismiss = () => {
    dialog.removeEventListener('pointerdown', onPointerDown);
    dialog.removeEventListener('pointerup', onPointerUp);
  };
});

onBeforeUnmount(() => {
  cleanupLightDismiss?.();
});

watch(
  () => props.memory,
  async (newMemory) => {
    await nextTick();
    const dialog = dialogRef.value;
    if (!dialog) return;

    if (newMemory && !dialog.open) {
      dialog.showModal();
    } else if (!newMemory && dialog.open) {
      dialog.close();
    }
  }
);
</script>

<style scoped>
.lightbox {
  margin: auto;
  padding: 0;
  border: 1px solid var(--border-gold);
  border-radius: 28px;
  background: var(--surface-elevated);
  box-shadow: 0 36px 96px rgba(43, 22, 35, 0.3);
  width: min(92vw, 940px);
  max-height: min(90vh, 760px);
  overflow: auto;
  opacity: 0;
  transform: translateY(10px) scale(0.98);
  transition:
    opacity 0.25s ease,
    transform 0.25s ease,
    display 0.25s ease,
    overlay 0.25s ease;
  transition-behavior: allow-discrete;
}

.lightbox[open] {
  display: block;
  opacity: 1;
  transform: translateY(0) scale(1);
}

@starting-style {
  .lightbox[open] {
    opacity: 0;
    transform: translateY(10px) scale(0.98);
  }
}

.lightbox::backdrop {
  background: rgba(34, 15, 29, 0.64);
  backdrop-filter: blur(8px);
}

.lightbox__panel {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(260px, 0.85fr);
  align-items: stretch;
}

.lightbox__close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 2;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.94);
  color: var(--text-dark);
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.lightbox__close:hover,
.lightbox__close:focus-visible {
  background: var(--primary-soft);
  transform: scale(1.06);
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}

.lightbox__media {
  background: #21101c;
  display: grid;
  place-items: center;
  min-height: 320px;
  max-height: min(85vh, 680px);
}

.lightbox__media img {
  width: 100%;
  height: 100%;
  max-height: min(85vh, 680px);
  object-fit: contain;
  display: block;
}

.lightbox-photo-enter-active,
.lightbox-photo-leave-active {
  transition: opacity 0.22s ease;
}

.lightbox-photo-enter-from,
.lightbox-photo-leave-to {
  opacity: 0;
}

.lightbox__body {
  padding: clamp(1.6rem, 3.5vw, 2.4rem);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.lightbox__meta {
  display: flex;
  align-items: center;
}

.lightbox__counter {
  font-family: var(--font-serif);
  font-size: 0.92rem;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.14em;
  color: var(--primary-dark);
  background: var(--primary-soft);
  padding: 0.25rem 0.78rem;
  border-radius: var(--radius-pill);
}

.lightbox__title {
  font-size: clamp(1.45rem, 2.5vw, 1.85rem);
  color: var(--text-dark);
}

.lightbox__caption {
  color: var(--text-body);
  font-size: 0.98rem;
  line-height: 1.88;
}

.lightbox__actions {
  margin-top: auto;
  padding-top: 1rem;
  display: grid;
  gap: 0.85rem;
}

.lightbox__link {
  width: 100%;
}

.lightbox__nav {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.65rem;
}

.lightbox__nav-btn {
  padding: 0.65rem 1rem;
  font-size: 0.86rem;
}

@media (max-width: 780px) {
  .lightbox__panel {
    grid-template-columns: 1fr;
  }

  .lightbox__media {
    max-height: 48vh;
  }

  .lightbox__media img {
    max-height: 48vh;
  }
}
</style>
