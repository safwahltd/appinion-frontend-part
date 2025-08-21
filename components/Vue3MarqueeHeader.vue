<script setup>
const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
  pause: {
    type: Boolean,
    default: false,
  },
});

const translate = useTranslateField();
</script>
<template>
  <div
    class="flex items-center justify-center overflow-hidden bg-primary text-white"
  >
    <client-only>
      <Vue3Marquee
        v-if="!pause"
        :pause="pause"
        :pause-on-hover="true"
      >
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
      </Vue3Marquee>
      
      <div v-else class="flex justify-center w-full">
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
      
      <template #fallback>
        <div class="flex justify-center w-full">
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
      </template>
    </client-only>
  </div>
</template>
