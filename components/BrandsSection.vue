<script setup>
const data = ref(null);

const settings = useSettings();
if (settings.value?.website_settings?.brand_section_on === "1") {
  const { data: fetchedData } = await useServerFetch("/brands");
  data.value = fetchedData.value;
}
</script>
<template>
  <section
    v-if="settings?.website_settings?.brand_section_on === '1'"
    class="container mb-10"
  >
    <div class="mx-auto rounded-[2.5rem] bg-white p-10 text-center shadow">
      <h2 class="mb-3 text-xl font-semibold text-primary sm:mb-6 sm:text-3xl">
        {{ $t("Our Brands") }}
      </h2>
      <p class="mb-6 text-base sm:text-xl">
        {{ $t("World-Renowned Beauty Brands Delivered to Your Doorstep") }}
      </p>

      <div class="text-start">
        <BannerSlider
          :pagination="false"
          :navigation="true"
          class="mb-6"
          :breakpoints="{
            0: {
              slidesPerView: 2,
              spaceBetween: 16,
            },
            767: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 6,
              spaceBetween: 24,
            },
          }"
          image-class="w-full aspect-square"
          :data="data"
          :path="'/products'"
          :query-params="['brand']"
        />
      </div>

      <NuxtLink
        to="/brands"
        class="jusitfy-center inline-flex h-9 items-center rounded-full border border-stroke bg-[#FBFBFF] px-4 text-sm font-light sm:text-base"
      >
        See more
        <span class="sr-only">See More Brands</span>
      </NuxtLink>
    </div>
  </section>
</template>
