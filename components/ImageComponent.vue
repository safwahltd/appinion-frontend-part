<script setup>
const { src, alt, className } = defineProps({
  src: {
    type: [String, null],
    default: null,
  },
  alt: {
    type: [String, null],
    required: true,
  },
  className: {
    type: String,
    default: "",
  },
  width: {
    type: [String, Number],
    default: "",
  },
  height: {
    type: [String, Number],
    default: "",
  },
  sizes: {
    type: String,
    default: "",
  },
  placeholderClass: {
    type: String,
    default: "/placeholder.png",
  },
  loading: {
    type: String,
    default: "lazy",
  },
});
</script>
<template>
  <NuxtImg
    :width="width"
    :height="height"
    :sizes="sizes"
    :src="src || `/placeholder.png`"
    :alt="alt"
    :class="twMerge(`object-cover`, className)"
    :loading="loading"
  />
</template>
