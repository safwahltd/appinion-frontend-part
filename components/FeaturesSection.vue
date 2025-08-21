<script setup>
const sliderRef = ref(null);
const translate = useTranslateField();
const getDesc = (feature) => {
  return translate(feature.desc, feature.desc_bn);
};
const settings = useSettings();
const data = ref(null);
const totalSlides = ref(0);
if (settings.value?.website_settings?.service_section_on === "1") {
  const { data: fetchedData } = await useServerFetch("/our-services");
  data.value = fetchedData.value;
  totalSlides.value = data.value?.data?.length;
}
</script>
<template>
  <section
    v-if="settings?.website_settings?.service_section_on === '1'"
    class="group container relative mb-[5.75rem]"
  >
    <Swiper
      :breakpoints="{
        0: {
          slidesPerView: 2,
          spaceBetween: '16px',
        },
        768: {
          slidesPerView: 2,
          spaceBetween: '24px',
        },
        1024: {
          slidesPerView: 4,
          spaceBetween: '24px',
        },
      }"
      :loop="totalSlides >= 2 * sliderRef?.params?.slidesPerView ? true : false"
      @swiper="(swiper) => (sliderRef = swiper)"
    >
      <SwiperSlide v-for="feature in data?.data" :key="`${feature.id}`">
        <div
          class="flex min-h-[20.25rem] flex-col items-center justify-center gap-4 rounded-2xl border border-stroke bg-white p-5 sm:p-10"
        >
          <ImageComponent
            width="96"
            height="96"
            :src="feature.img_url"
            alt="placeholder"
            class="aspect-square w-full max-w-24 object-cover"
          />
          <h4 class="text-base font-semibold text-secondary sm:text-lg">
            {{ translate(feature.title, feature.title_bn) }}
          </h4>
          <!-- eslint-disable vue/no-v-html -->
          <div
            class="max-lines-4 text-sm sm:text-base"
            v-html="getDesc(feature)"
          />
        </div>
      </SwiperSlide>
    </Swiper>
    <button
      v-if="totalSlides > sliderRef?.params?.slidesPerView"
      class="absolute left-8 top-1/2 z-[2] -translate-y-1/2 rounded-full opacity-0 shadow transition group-hover:opacity-100"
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
      class="absolute right-8 top-1/2 z-[2] -translate-y-1/2 rounded-full opacity-0 shadow transition group-hover:opacity-100"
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
  </section>
</template>
