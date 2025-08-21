// import { ref, computed, onUnmounted } from "vue";
import { DateTime } from "luxon";

export function useTimer(initialTime) {
  const timeLeft = ref(0);
  let intervalId;

  const startTimer = () => {
    if (intervalId) return; // Prevent multiple intervals
    timeLeft.value = initialTime;
    intervalId = setInterval(() => {
      if (timeLeft.value > 0) {
        timeLeft.value -= 1;
      } else {
        clearInterval(intervalId);
        intervalId = null;
      }
    }, 1000);
  };

  const restartTimer = () => {
    timeLeft.value = initialTime;
    startTimer();
  };

  const { locale } = useI18n();

  const formattedTime = computed(() => {
    const duration = DateTime.fromSeconds(timeLeft.value)
      .setLocale(locale.value)
      .toFormat("mm:ss");
    return duration;
  });

  onUnmounted(() => {
    clearInterval(intervalId);
  });

  return { timeLeft, startTimer, formattedTime, restartTimer };
}
