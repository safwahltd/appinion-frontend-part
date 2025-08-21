<script setup>
const { text } = defineProps({
  text: {
    type: String,
    required: false,
    default: "Not Available",
  },
});
</script>
<template>
  <p class="mb-20 rounded-2xl bg-white p-6 text-start shadow">{{ $t(text) }}</p>
</template>
