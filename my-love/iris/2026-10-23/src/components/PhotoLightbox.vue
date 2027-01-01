<template>
  <dialog
    ref="dialogRef"
    class="photo-lightbox-dialog"
    closedby="any"
    :aria-label="caption || '旅程照片大圖預覽'"
    @close="handleNativeClose"
    @pointerdown="handlePointerDown"
    @pointerup="handlePointerUp"
    @keydown.left.prevent="showPrev"
    @keydown.right.prevent="showNext"
  >
    <div class="lightbox-frame">
      <button
        type="button"
        class="lightbox-close-btn"
        autofocus
        aria-label="關閉放大視窗"
        title="關閉 (Esc)"
        @click="close"
      >
        ✕
      </button>

      <div class="lightbox-stage">
        <button
          v-if="hasMultiple"
          type="button"
          class="lightbox-nav-btn prev"
          aria-label="上一張照片"
          @click="showPrev"
        >
          ‹
        </button>

        <img
          v-if="currentUrl"
          :src="currentUrl"
          :alt="caption || '旅程照片'"
          class="lightbox-full-img"
        />

        <button
          v-if="hasMultiple"
          type="button"
          class="lightbox-nav-btn next"
          aria-label="下一張照片"
          @click="showNext"
        >
          ›
        </button>
      </div>

      <div v-if="caption || hasMultiple" class="lightbox-footer">
        <div v-if="caption" class="lightbox-caption font-serif">
          <span class="lightbox-sparkle" aria-hidden="true">✦</span>
          <span>{{ caption }}</span>
        </div>
        <div v-if="hasMultiple" class="lightbox-counter font-display">
          {{ activeIndex + 1 }} / {{ images.length }}
        </div>
      </div>
    </div>
  </dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

const props = defineProps<{
  open: boolean
  images: string[]
  initialIndex: number
  caption: string
}>()

const emit = defineEmits<{
  close: []
}>()

const dialogRef = ref<HTMLDialogElement | null>(null)
const activeIndex = ref(0)
let pressedOutside = false

const hasMultiple = computed(() => props.images.length > 1)
const currentUrl = computed(() => props.images[activeIndex.value] ?? '')

watch(
  () => [props.open, props.initialIndex, props.images] as const,
  ([isOpen, idx]) => {
    activeIndex.value = idx
    const dialog = dialogRef.value
    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }
)

function close() {
  const dialog = dialogRef.value
  if (dialog?.open) {
    dialog.close()
  }
}

function handleNativeClose() {
  emit('close')
}

function isOutsideDialog(e: PointerEvent, dialog: HTMLDialogElement): boolean {
  const rect = dialog.getBoundingClientRect()
  return (
    e.clientX < rect.left ||
    e.clientX > rect.right ||
    e.clientY < rect.top ||
    e.clientY > rect.bottom
  )
}

// Fallback light-dismiss for browsers without native dialog closedby="any"
function handlePointerDown(e: PointerEvent) {
  if ('closedBy' in HTMLDialogElement.prototype) return
  const dialog = dialogRef.value
  pressedOutside = dialog ? isOutsideDialog(e, dialog) : false
}

function handlePointerUp(e: PointerEvent) {
  if ('closedBy' in HTMLDialogElement.prototype) return
  const dialog = dialogRef.value
  if (dialog && pressedOutside && isOutsideDialog(e, dialog)) {
    dialog.close()
  }
  pressedOutside = false
}

function showPrev() {
  if (!hasMultiple.value) return
  activeIndex.value = (activeIndex.value - 1 + props.images.length) % props.images.length
}

function showNext() {
  if (!hasMultiple.value) return
  activeIndex.value = (activeIndex.value + 1) % props.images.length
}
</script>

<style scoped>
.photo-lightbox-dialog {
  margin: auto;
  padding: 0;
  border: none;
  background: transparent;
  max-width: min(92vw, 1080px);
  max-height: 92vh;
  overflow: visible;
  color: var(--text-light);
}

.photo-lightbox-dialog:modal {
  overscroll-behavior: contain;
}

.photo-lightbox-dialog::backdrop {
  background: rgba(18, 21, 34, 0.86);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  overflow: hidden;
  overscroll-behavior: contain;
}

.lightbox-frame {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9rem;
}

.lightbox-stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox-full-img {
  display: block;
  max-width: min(90vw, 1040px);
  max-height: 78vh;
  object-fit: contain;
  border-radius: var(--radius-lg);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.16);
}

.lightbox-close-btn {
  position: absolute;
  top: -48px;
  right: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.14);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  font-size: 1.1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.lightbox-close-btn:hover {
  background: var(--primary-maple);
  border-color: var(--primary-maple);
  transform: scale(1.06);
}

.lightbox-nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: rgba(18, 21, 34, 0.6);
  color: #fff;
  font-size: 1.65rem;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.lightbox-nav-btn:hover {
  background: var(--primary-maple);
  border-color: var(--primary-maple);
}

.lightbox-nav-btn.prev {
  left: 12px;
}

.lightbox-nav-btn.next {
  right: 12px;
}

.lightbox-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.lightbox-caption {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 1.15rem;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.18);
  font-size: 0.92rem;
  color: rgba(255, 255, 255, 0.95);
}

.lightbox-sparkle {
  color: var(--accent-ginkgo);
}

.lightbox-counter {
  font-size: 0.82rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.82);
  background: rgba(255, 255, 255, 0.12);
  padding: 0.35rem 0.8rem;
  border-radius: var(--radius-full);
}

@media (max-width: 640px) {
  .lightbox-close-btn {
    top: 10px;
    right: 10px;
    z-index: 5;
    background: rgba(18, 21, 34, 0.72);
  }

  .lightbox-nav-btn {
    width: 36px;
    height: 36px;
    font-size: 1.35rem;
  }
}
</style>
