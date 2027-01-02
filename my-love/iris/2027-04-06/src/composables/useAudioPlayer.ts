import { onUnmounted, ref } from 'vue'

export function useAudioPlayer(src: string) {
  const isPlaying = ref(false)
  let audio: HTMLAudioElement | null = null

  const ensureAudio = () => {
    if (!audio) {
      audio = new Audio(src)
      audio.loop = true
      audio.volume = 0.35
      audio.addEventListener('ended', () => {
        isPlaying.value = false
      })
    }
    return audio
  }

  const toggle = async () => {
    const player = ensureAudio()
    if (isPlaying.value) {
      player.pause()
      isPlaying.value = false
      return
    }
    try {
      await player.play()
      isPlaying.value = true
    } catch {
      isPlaying.value = false
    }
  }

  onUnmounted(() => {
    if (audio) {
      audio.pause()
      audio = null
    }
  })

  return {
    isPlaying,
    toggle,
  }
}
