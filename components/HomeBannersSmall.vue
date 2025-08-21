<script setup>
const { data } = await useServerFetch("/banners/2");
</script>
<template>
  <BannerExternal
    :width="'652'"
    :height="'300'"
    image-class="h-auto aspect-[652/300]"
    :navigation="true"
    :pagination="false"
    :data="{ data: data?.data }"
    :breakpoints="{
      0: {
        slidesPerView: 2,
        spaceBetween: 16,
      },

      768: {
        slidesPerView: 2,
        spaceBetween: 16,
      },
    }"
  />
</template>
