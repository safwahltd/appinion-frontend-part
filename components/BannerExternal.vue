<script setup>
const { imageClass, pagination, navigation, breakpoints, data, width, height } =
  defineProps({
    imageClass: {
      type: String,
      default: "",
    },
    sliderClass: {
      type: String,
      default: "",
    },
    pagination: {
      type: [Object, Boolean],
      default: () => ({
        clickable: true,
      }),
    },
    navigation: {
      type: Boolean,
      default: false,
    },
    breakpoints: {
      type: Object,
      default: () => ({
        0: {
          slidesPerView: 1,
        },
      }),
    },
    data: {
      type: Object,
      default: null,
    },
    width: {
      type: String,
      default: "1320",
    },
    height: {
      type: String,
      default: "400",
    },
  });
const sliderRef = ref(null);
const totalSlides = computed(() => data?.data?.length);

function getRef(swiperInstance) {
  sliderRef.value = swiperInstance;
}
</script>
<template>
  <div v-if="totalSlides" class="group relative">
    <Swiper
      :modules="[SwiperAutoplay, SwiperEffectCreative, SwiperPagination]"
      :loop="totalSlides >= 2 * sliderRef?.params?.slidesPerView ? true : false"
      :autoplay="{
        delay: 8000,
        disableOnInteraction: true,
      }"
      :pagination="pagination"
      :breakpoints="breakpoints"
      @swiper="getRef"
    >
      <SwiperSlide v-for="item in data?.data" :key="`${item.id}`">
        <NuxtLink :to="item?.url_link" external target="_blank">
          <ImageComponent
            :width="width"
            :height="height"
            :class-name="
              twMerge(`w-full h-[25rem] object-cover rounded-3xl`, imageClass)
            "
            :src="item?.logo_path || item?.img_url"
            :alt="item?.name || `safwah mart banner`"
            :loading="`eager`"
          />
        </NuxtLink>
      </SwiperSlide>
    </Swiper>
    <button
      v-if="navigation && totalSlides > sliderRef?.params?.slidesPerView"
      aria-label="Previous"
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
      v-if="navigation && totalSlides > sliderRef?.params?.slidesPerView"
      aria-label="Next"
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
</template>
