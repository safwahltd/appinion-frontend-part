<script setup>
const sliderRef = ref(null);
function getRef(swiperInstance) {
  sliderRef.value = swiperInstance;
}

const data = ref([]);
const totalSlides = ref(0);

const settings = useSettings();
if (settings.value?.website_settings?.offer_section_on === "1") {
  const { data: fetchedData } = await useServerFetch(`/offer-banners/1/0`);
  data.value = fetchedData.value;
  totalSlides.value = data.value?.length;
}
</script>
<template>
  <section
    v-if="data?.length && settings?.website_settings?.offer_section_on === '1'"
    class="container mb-10"
  >
    <div
      class="mx-auto rounded-[2.5rem] bg-white p-5 text-center shadow md:p-10"
    >
      <h2 class="mb-3 text-xl font-semibold text-primary sm:mb-6 sm:text-3xl">
        {{ $t("Offers") }}
      </h2>

      <p class="mb-6 text-base sm:text-xl">
        {{ $t("Discover and indulge in the products you love.") }}
      </p>

      <div class="group relative mb-6 text-start">
        <Swiper
          :modules="[
            SwiperAutoplay,
            SwiperEffectCreative,
            SwiperPagination,
            SwiperGrid,
          ]"
          :loop="false"
          :autoplay="{
            delay: 8000,
            disableOnInteraction: true,
          }"
          :pagination="false"
          :space-between="16"
          :breakpoints="{
            0: {
              slidesPerView: data?.length >= 2 ? 2 : data?.length,
              grid: {
                rows: 2,
                fill: 'row',
              },
            },
            1024: {
              slidesPerView: data?.length >= 3 ? 3 : data?.length,
              grid: {
                rows: 1,
                fill: 'column',
              },
            },
          }"
          @swiper="getRef"
        >
          <SwiperSlide v-for="item in data" :key="`${item.id}`">
            <NuxtLink
              :to="{
                path: '/products',
                query: { productSlugs: item.product_slugs.toString() },
              }"
            >
              <ImageComponent
                :width="data?.length === 1 ? 1200 : 400"
                :height="data?.length === 1 ? 600 : 200"
                :class-name="'w-full object-cover rounded-3xl h-auto aspect-[400/200]'"
                :src="item?.banner_img_url ?? null"
                :alt="item?.name || `Safwah Mart`"
              />
            </NuxtLink>
          </SwiperSlide>
        </Swiper>
        <button
          v-if="totalSlides > sliderRef?.params?.slidesPerView"
          class="absolute left-4 top-1/2 z-[2] -translate-y-1/2 opacity-0 transition group-hover:opacity-100"
          @click="() => sliderRef.slidePrev()"
        >
          <img
            width="32"
            height="32"
            src="~/assets/icons/circle-left.svg"
            class="h-8 w-8"
            alt="previous"
          />
        </button>
        <button
          v-if="totalSlides > sliderRef?.params?.slidesPerView"
          class="absolute right-4 top-1/2 z-[2] -translate-y-1/2 opacity-0 transition group-hover:opacity-100"
          @click="() => sliderRef.slideNext()"
        >
          <img
            width="32"
            height="32"
            src="~/assets/icons/circle-right.svg"
            class="h-8 w-8"
            alt="next"
          />
        </button>
      </div>
      <NuxtLink
        to="/offers"
        class="jusitfy-center inline-flex h-9 items-center rounded-full border border-stroke bg-[#FBFBFF] px-4 text-sm font-light sm:text-base"
        aria-label="Navigate to view all offers."
      >
        {{ $t("See more") }}
        <span class="sr-only"> Navigate to view all offers. </span>
      </NuxtLink>
    </div>
  </section>
</template>
