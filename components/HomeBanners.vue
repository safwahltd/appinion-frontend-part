<script setup>
const { data } = await useServerFetch("/banners/1");
</script>
<template>
  <BannerExternal
    :navigation="true"
    image-class="h-auto aspect-[1320/400]"
    :data="{ data: data?.data }"
  />
</template>
