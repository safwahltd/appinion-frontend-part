<script setup>
const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
  pause: {
    type: Boolean,
    default: false,
  },
  speed: {
    type: Number,
    default: 20, // seconds
  },
});

const translate = useTranslateField();

const duplicateSetCount = computed(() => (props.pause ? 1 : 6));
</script>
<template>
  <div
    class="z-[1] flex min-h-10 items-center justify-center overflow-hidden whitespace-nowrap bg-primary py-2 text-white"
  >
    <div
      :class="[
        { 'animate-marquee will-change-transform': !pause },
        pause ? 'flex justify-center' : 'inline-flex',
      ]"
      :style="{ '--speed': `${speed}s` }"
      class="items-center"
    >
      <template v-for="set in duplicateSetCount" :key="`set-${set}`">
        <span
          v-for="(item, index) in items"
          :key="`${index}-${item.id}`"
          class="inline-flex flex-shrink-0 items-center gap-2"
        >
          <NuxtIcon name="award_star" class="text-24" />
          <span class="whitespace-nowrap leading-none">
            {{ translate(item.title, item.title_bn) }}
          </span>
          <NuxtIcon name="award_star" class="text-24" />
        </span>
      </template>
    </div>
  </div>
</template>

<style scoped>
@keyframes marquee {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(-16.666667%, 0, 0);
  }
}

.animate-marquee {
  animation: marquee var(--speed) linear infinite;
}

/* Pause on hover */
.animate-marquee:hover {
  animation-play-state: paused;
}
</style>
