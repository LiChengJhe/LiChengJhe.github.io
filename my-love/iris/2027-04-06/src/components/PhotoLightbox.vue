<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-vue-next'
import { MEMORY_CATEGORY_LABELS } from '@/data/proposalData'
import type { MemoryItem } from '@/types'

const props = defineProps<{
  memory: MemoryItem | null
  hasPrev: boolean
  hasNext: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'prev'): void
  (e: 'next'): void
}>()

const dialogRef = ref<HTMLDialogElement | null>(null)

const handleNativeClose = () => {
  if (dialogRef.value) {
    dialogRef.value.returnValue = ''
  }
  emit('close')
}

// Fallback light-dismiss for browsers without native `closedby="any"` support (e.g. Safari)
let pressedOutside = false

const isOutsideDialog = (event: PointerEvent, dialog: HTMLDialogElement) => {
  const rect = dialog.getBoundingClientRect()
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
}

const onPointerDown = (event: PointerEvent) => {
  const dialog = dialogRef.value
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
  pressedOutside = isOutsideDialog(event, dialog)
}

const onPointerUp = (event: PointerEvent) => {
  const dialog = dialogRef.value
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
  if (pressedOutside && isOutsideDialog(event, dialog)) {
    dialog.close()
  }
  pressedOutside = false
}

const onKeydown = (event: KeyboardEvent) => {
  if (!props.memory) return
  if (event.key === 'ArrowLeft' && props.hasPrev) {
    emit('prev')
  } else if (event.key === 'ArrowRight' && props.hasNext) {
    emit('next')
  }
}

watch(
  () => props.memory,
  (next) => {
    const dialog = dialogRef.value
    if (!dialog) return
    if (next && !dialog.open) {
      dialog.showModal()
    } else if (!next && dialog.open) {
      dialog.close()
    }
  }
)

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <dialog
    ref="dialogRef"
    class="lightbox-dialog"
    closedby="any"
    aria-labelledby="lightbox-title"
    @close="handleNativeClose"
    @pointerdown="onPointerDown"
    @pointerup="onPointerUp"
  >
    <div v-if="memory" class="lightbox-card">
      <div class="lightbox-topbar">
        <div class="lightbox-meta">
          <span class="lightbox-category">
            {{ MEMORY_CATEGORY_LABELS[memory.category] }}
          </span>
          <span class="lightbox-location">
            <MapPin :size="14" />
            {{ memory.location }}
          </span>
          <span class="lightbox-date">{{ memory.date }}</span>
        </div>

        <form method="dialog">
          <button
            type="submit"
            class="close-btn"
            aria-label="關閉照片檢視"
            autofocus
          >
            <X :size="20" />
          </button>
        </form>
      </div>

      <div class="lightbox-media">
        <img :src="memory.image" :alt="memory.alt" />
      </div>

      <div class="lightbox-footer">
        <div class="lightbox-text">
          <h1 id="lightbox-title" class="lightbox-title">{{ memory.title }}</h1>
          <p class="lightbox-caption">{{ memory.caption }}</p>
        </div>

        <div class="lightbox-nav">
          <button
            type="button"
            class="nav-circle"
            :disabled="!hasPrev"
            aria-label="上一張照片"
            @click="$emit('prev')"
          >
            <ChevronLeft :size="18" />
          </button>
          <button
            type="button"
            class="nav-circle"
            :disabled="!hasNext"
            aria-label="下一張照片"
            @click="$emit('next')"
          >
            <ChevronRight :size="18" />
          </button>
        </div>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.lightbox-dialog {
  padding: 0;
  border: none;
  background: transparent;
  max-width: min(92vw, 880px);
  max-height: 92dvh;
  margin: auto;
  overflow: visible;
}

.lightbox-dialog::backdrop {
  background: rgba(28, 20, 19, 0.72);
  backdrop-filter: blur(6px);
}

.lightbox-card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border-strong);
  box-shadow: var(--shadow-elevated);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  max-height: 90dvh;
}

.lightbox-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.9rem 1.25rem;
  border-bottom: 1px solid var(--color-border);
}

.lightbox-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.7rem;
  font-size: 0.85rem;
  color: var(--color-muted);
}

.lightbox-category {
  padding: 0.2rem 0.65rem;
  border-radius: var(--radius-pill);
  background: var(--color-rose-soft);
  color: var(--color-rose-deep);
  font-size: 0.76rem;
  font-weight: 600;
}

.lightbox-location {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--color-gold);
  font-weight: 500;
}

.lightbox-date {
  font-family: var(--font-display);
  letter-spacing: 0.08em;
}

.close-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: var(--color-surface-tinted);
  color: var(--color-ink);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.close-btn:hover {
  background: var(--color-rose-soft);
  color: var(--color-rose-deep);
}

.lightbox-media {
  background: #1a1514;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  max-height: 62dvh;
}

.lightbox-media img {
  max-height: 62dvh;
  width: auto;
  max-width: 100%;
  object-fit: contain;
}

.lightbox-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  padding: 1.2rem 1.5rem;
}

.lightbox-title {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-ink);
  margin: 0 0 0.35rem;
}

.lightbox-caption {
  font-size: 0.94rem;
  color: var(--color-ink-soft);
  margin: 0;
  line-height: 1.7;
}

.lightbox-nav {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.nav-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
  color: var(--color-ink);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.nav-circle:hover:not(:disabled) {
  background: var(--color-rose);
  border-color: var(--color-rose);
  color: #ffffff;
}

.nav-circle:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

@media (max-width: 640px) {
  .lightbox-footer {
    flex-direction: column;
    align-items: flex-start;
  }

  .lightbox-nav {
    align-self: flex-end;
  }
}
</style>
