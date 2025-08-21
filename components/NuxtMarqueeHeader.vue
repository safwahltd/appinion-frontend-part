<script setup>
// Props for customization
const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
  play: {
    type: Boolean,
    default: true,
  },
  // Base speed configuration
  baseSpeed: {
    type: Number,
    default: 1, // Relative speed multiplier
  },
  // Target duration for one complete cycle (seconds)
  targetDuration: {
    type: Number,
    default: 30,
  },
  // Minimum and maximum speeds (pixels per second) - adjusted for better control
  minSpeed: {
    type: Number,
    default: 10, // Slower minimum
  },
  maxSpeed: {
    type: Number,
    default: 60, // Lower maximum to prevent too fast speeds
  },
  // SSR fallback
  ssrDuration: {
    type: Number,
    default: 30,
  },
});

const containerRef = ref(null);
const measurements = ref({
  containerWidth: 0,
  contentWidth: 0,
  measured: false,
});

// Adaptive speed calculation
const adaptiveSpeed = computed(() => {
  if (!measurements.value.measured) {
    return props.ssrDuration;
  }

  const { containerWidth, contentWidth } = measurements.value;

  // Total distance the content needs to travel
  const totalDistance = containerWidth + contentWidth;

  // Desktop adjustment - slower on larger screens
  let screenAdjustment = 1;
  if (containerWidth >= 1024) {
    screenAdjustment = 0.4; // Much slower on desktop
  } else if (containerWidth >= 768) {
    screenAdjustment = 0.6; // Slower on tablet
  }

  // Calculate base pixels per second based on target duration
  let pixelsPerSecond =
    (totalDistance / props.targetDuration) * screenAdjustment;

  // Apply speed multiplier
  pixelsPerSecond *= props.baseSpeed;

  // Apply bounds to prevent too fast or too slow animations
  pixelsPerSecond = Math.max(
    Math.min(pixelsPerSecond, props.maxSpeed),
    props.minSpeed,
  );

  // Convert to duration (NuxtMarquee expects duration, not speed)
  const duration = totalDistance / pixelsPerSecond;

  return Math.max(Math.min(duration, 100), 2);
});

// Alternative approach: Consistent reading time per character
const readingTimeBasedSpeed = computed(() => {
  if (!measurements.value.measured) {
    return props.ssrDuration;
  }

  const { containerWidth, contentWidth } = measurements.value;

  // Calculate total character count (approximate)
  const totalChars = props.items.reduce((sum, item) => {
    const title = item.title || "";
    const titleBn = item.title_bn || "";
    return sum + Math.max(title.length, titleBn.length);
  }, 0);

  // Base reading time: adjust based on screen size
  let readingTimePerChar = 300; // milliseconds - slower base
  if (containerWidth >= 1024) {
    readingTimePerChar = 500; // Much slower on desktop
  } else if (containerWidth >= 768) {
    readingTimePerChar = 400; // Slower on tablet
  }

  const totalReadingTime = (totalChars * readingTimePerChar) / 1000; // convert to seconds

  // Add extra time for comfortable viewing
  const comfortableDuration = totalReadingTime * 2.5; // Increased multiplier

  // Calculate speed
  const totalDistance = containerWidth + contentWidth;
  const pixelsPerSecond = totalDistance / comfortableDuration;

  // Apply bounds
  const boundedSpeed = Math.max(
    Math.min(pixelsPerSecond, props.maxSpeed),
    props.minSpeed,
  );
  const duration = totalDistance / boundedSpeed;

  return Math.max(Math.min(duration, 120), 8); // Increased minimum duration
});

// Viewport-responsive speed
const responsiveSpeed = computed(() => {
  if (!measurements.value.measured) {
    return props.ssrDuration;
  }

  const { containerWidth, contentWidth } = measurements.value;

  // Different speed factors based on viewport width - desktop should be slower
  let speedFactor;
  if (containerWidth < 768) {
    speedFactor = 1; // Normal on mobile (keep current good speed)
  } else if (containerWidth < 1024) {
    speedFactor = 0.7; // Slower on tablet
  } else {
    speedFactor = 0.5; // Much slower on desktop
  }

  // Calculate base speed
  const totalDistance = containerWidth + contentWidth;
  let pixelsPerSecond = (totalDistance / props.targetDuration) * speedFactor;

  // For very short content like "ABCD", slow it down even more
  const contentRatio = contentWidth / containerWidth;
  if (contentRatio < 0.3) {
    // Very short content - slow down significantly
    pixelsPerSecond *= 0.6;
  } else if (contentRatio < 1) {
    // Shorter content - slow down
    pixelsPerSecond *= 0.8;
  } else if (contentRatio > 3) {
    // Much longer content - speed up slightly
    pixelsPerSecond *= 1.1;
  }

  // Apply bounds
  pixelsPerSecond = Math.max(
    Math.min(pixelsPerSecond, props.maxSpeed),
    props.minSpeed,
  );

  const duration = totalDistance / pixelsPerSecond;
  return Math.max(Math.min(duration, 100), 3);
});

// Choose which speed calculation to use
const finalSpeed = computed(() => {
  // You can switch between different approaches:
  // return adaptiveSpeed.value;
  // return readingTimeBasedSpeed.value;
  return responsiveSpeed.value;
});

const measure = async () => {
  if (!process.client || !containerRef.value) return;

  await nextTick();

  const container = containerRef.value;
  const containerWidth = container.offsetWidth;

  // Find marquee content element
  const marqueeContent = container.querySelector(".marquee-content");

  if (marqueeContent) {
    // Force layout calculation
    marqueeContent.style.display = "inline-flex";
    const contentWidth = marqueeContent.scrollWidth;

    measurements.value = {
      containerWidth,
      contentWidth,
      measured: true,
    };
  }
};

// Debounced resize handler
const debouncedMeasure = useDebounce(measure, 150);

// Measure on mount, when items change, and on resize
onMounted(() => {
  measure();
  window.addEventListener("resize", debouncedMeasure);
});

onUnmounted(() => {
  window.removeEventListener("resize", debouncedMeasure);
});

watch(() => props.items, measure, { deep: true, flush: "post" });

const translate = useTranslateField();
</script>

<template>
  <div class="bg-primary text-white">
    <client-only>
      <NuxtMarquee
        :speed="finalSpeed"
        :auto-fill="false"
        :pause-on-hover="true"
        :play="play"
        ref="containerRef"
        class="marquee-container"
      >
        <div class="marquee-content inline-flex">
          <span
            v-for="(item, index) in items"
            :key="`${index}`"
            class="inline-flex items-center gap-2 px-4 py-2"
          >
            <NuxtIcon name="award_star" class="flex-shrink-0 text-24" />
            <span class="whitespace-nowrap leading-none">
              {{ translate(item.title, item.title_bn) }}
            </span>
            <NuxtIcon name="award_star" class="flex-shrink-0 text-24" />
          </span>
        </div>
      </NuxtMarquee>

      <template #fallback>
        <div class="flex items-center justify-start gap-2 overflow-hidden py-2">
          <span
            v-for="(item, index) in items"
            :key="`${index}`"
            class="inline-flex items-center gap-2 px-4 py-2 leading-none"
          >
            <NuxtIcon name="award_star" class="flex-shrink-0 text-24" />
            <span class="whitespace-nowrap leading-none">
              {{ translate(item.title, item.title_bn) }}
            </span>
            <NuxtIcon name="award_star" class="flex-shrink-0 text-24" />
          </span>
        </div>
      </template>
    </client-only>
  </div>
</template>

<style scoped>
.marquee-container {
  width: 100%;
}

.marquee-content {
  white-space: nowrap;
}
</style>
