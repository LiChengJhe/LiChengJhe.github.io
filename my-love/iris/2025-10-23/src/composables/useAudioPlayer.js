import { onBeforeUnmount, ref } from 'vue';

/**
 * Manages background melody playback with toggle support and clean lifecycle disposal.
 */
export function useAudioPlayer(src) {
  const isPlaying = ref(false);
  let audioElement = null;

  const ensureAudio = () => {
    if (audioElement) return audioElement;

    audioElement = new Audio(src);
    audioElement.preload = 'auto';
    audioElement.loop = true;
    audioElement.addEventListener('play', () => {
      isPlaying.value = true;
    });
    audioElement.addEventListener('pause', () => {
      isPlaying.value = false;
    });
    audioElement.addEventListener('ended', () => {
      isPlaying.value = false;
    });
    return audioElement;
  };

  const play = async () => {
    try {
      const audio = ensureAudio();
      await audio.play();
    } catch (error) {
      console.warn('音樂播放失敗：', error);
      isPlaying.value = false;
    }
  };

  const pause = () => {
    audioElement?.pause();
  };

  const toggle = async () => {
    if (isPlaying.value) {
      pause();
    } else {
      await play();
    }
  };

  onBeforeUnmount(() => {
    if (!audioElement) return;
    audioElement.pause();
    audioElement.removeAttribute('src');
    audioElement.load();
    audioElement = null;
  });

  return {
    isPlaying,
    play,
    pause,
    toggle
  };
}
