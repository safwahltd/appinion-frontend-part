<script setup>
const { data } = await useServerFetch("/homepage-sections");
</script>
<template>
  <div v-for="(section, index) in data?.data" :key="`section-${index}`">
    <ProductSection :section="section" />
  </div>
</template>
