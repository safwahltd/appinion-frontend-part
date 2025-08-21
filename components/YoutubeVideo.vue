<script setup>
const { width } = defineProps({
  width: {
    type: String,
    required: true,
  },
});
</script>
<template>
  <iframe
    :width="width"
    src="https://www.youtube.com/embed/lYSJo36KYZk?si=85PM22TnvmTgxiMn"
    title="YouTube video player"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerpolicy="strict-origin-when-cross-origin"
    allowfullscreen
    class="mb-8 aspect-video rounded-3xl"
  />
</template>
