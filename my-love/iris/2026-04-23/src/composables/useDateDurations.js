import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

const MS_PER_DAY = 1000 * 60 * 60 * 24;
const CLOCK_REFRESH_MS = 60_000;

/**
 * Format elapsed time between two dates as "X年Y天" or "Y天".
 */
function formatYearDayDuration(fromDate, nowDate) {
  const totalDays = Math.max(0, Math.floor((nowDate - fromDate) / MS_PER_DAY));
  const years = Math.floor(totalDays / 365);
  const days = totalDays % 365;
  return years > 0 ? `${years}年 ${days}天` : `${days}天`;
}

/**
 * Reactive elapsed-time counters for key relationship milestones.
 */
export function useDateDurations({
  knowDate = '2023-02-18T00:00:00',
  togetherDate = '2023-04-23T00:00:00'
} = {}) {
  const knowStart = new Date(knowDate);
  const togetherStart = new Date(togetherDate);
  const now = ref(new Date());
  let clockTimer = null;

  const knownDuration = computed(() => formatYearDayDuration(knowStart, now.value));
  const togetherDuration = computed(() => formatYearDayDuration(togetherStart, now.value));

  onMounted(() => {
    clockTimer = window.setInterval(() => {
      now.value = new Date();
    }, CLOCK_REFRESH_MS);
  });

  onBeforeUnmount(() => {
    if (clockTimer !== null) {
      window.clearInterval(clockTimer);
      clockTimer = null;
    }
  });

  return {
    knownDuration,
    togetherDuration
  };
}
