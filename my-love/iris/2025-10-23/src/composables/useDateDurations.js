import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

const MS_PER_DAY = 1000 * 60 * 60 * 24;

/**
 * Formats an elapsed date range into a human-readable Chinese year/day string.
 */
export function formatElapsedDuration(fromDate, currentDate) {
  const totalDays = Math.max(0, Math.floor((currentDate - fromDate) / MS_PER_DAY));
  const years = Math.floor(totalDays / 365);
  const days = totalDays % 365;
  return years > 0 ? `${years} 年 ${days} 天` : `${days} 天`;
}

/**
 * Provides reactive elapsed-time strings for milestone dates, refreshed every minute.
 */
export function useDateDurations(dates, refreshMs = 60_000) {
  const now = ref(new Date());
  let timerId = null;

  const knownDuration = computed(() => formatElapsedDuration(dates.knownSince, now.value));
  const togetherDuration = computed(() => formatElapsedDuration(dates.togetherSince, now.value));

  onMounted(() => {
    timerId = window.setInterval(() => {
      now.value = new Date();
    }, refreshMs);
  });

  onBeforeUnmount(() => {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  });

  return {
    knownDuration,
    togetherDuration
  };
}
