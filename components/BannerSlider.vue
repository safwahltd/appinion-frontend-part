<script setup>
const {
  imageClass,
  pagination,
  navigation,
  breakpoints,
  data,
  path,
  queryParams,
} = defineProps({
  imageClass: {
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
  path: {
    type: String,
    default: "/products",
  },
  queryParams: {
    type: Array,
    default: null,
  },
});
const sliderRef = ref(null);
const totalSlides = computed(() => data?.data?.length);

const getPath = (id) => {
  const query = {};
  if (queryParams?.length) {
    queryParams.forEach((item) => {
      query[item] = id;
    });
  }

  return { path, query };
};
</script>
<template>
  <div v-if="totalSlides" class="group relative">
    <Swiper
      :modules="[SwiperAutoplay, SwiperPagination]"
      :loop="totalSlides >= 2 * sliderRef?.params?.slidesPerView ? true : false"
      :autoplay="{
        delay: 8000,
        disableOnInteraction: true,
      }"
      :speed="1500"
      :pagination="pagination"
      :breakpoints="breakpoints"
      @swiper="(swiper) => (sliderRef = swiper)"
    >
      <SwiperSlide v-for="item in data?.data" :key="`${item.id}`">
        <NuxtLink :to="getPath(item.slug)">
          <ImageComponent
            width="200"
            height="200"
            :class-name="twMerge(`object-cover rounded-3xl `, imageClass)"
            :src="item?.logo_url || item?.img_url || item?.banner_img_url || ''"
            :alt="item?.name || `Safwah Mart`"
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
