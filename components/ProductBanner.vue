<script setup>
const { navigation, breakpoints, productClass, products, productSize } =
  defineProps({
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
          slidesPerView: 2,
          spaceBetween: "16",
        },
        575: {
          slidesPerView: 2,
          spaceBetween: "16",
        },
        640: {
          slidesPerView: `auto`,
          spaceBetween: "0",
        },
      }),
    },
    productClass: {
      type: String,
      default: "",
    },
    productSize: {
      type: String,
      default: "",
    },
    products: {
      type: [Object, Array, null],
      required: true,
      default: null,
    },
  });
const sliderRef = ref(null);
const totalSlides = computed(() => products?.length);

function getRef(swiperInstance) {
  sliderRef.value = swiperInstance;
}

function pauseCarousel() {
  if (sliderRef.value) {
    sliderRef.value.autoplay.stop();
  }
}

function resumeCarousel() {
  if (sliderRef.value) {
    sliderRef.value.autoplay.start();
  }
}

onBeforeUnmount(() => {
  if (sliderRef.value) {
    sliderRef.value.destroy(true, true);
  }
});
</script>
<template>
  <section v-if="products?.length" class="group relative mb-6">
    <Swiper
      :modules="[SwiperAutoplay, SwiperEffectCreative, SwiperPagination]"
      :autoplay="{
        delay: 8000,
        disableOnInteraction: true,
      }"
      :loop="totalSlides >= 2 * sliderRef?.params?.slidesPerView ? true : false"
      :pagination="false"
      :breakpoints="breakpoints"
      @swiper="getRef"
      @mouseenter="pauseCarousel"
      @mouseleve="resumeCarousel"
    >
      <SwiperSlide v-for="product in products" :key="`${product.id}`">
        <ProductSingle
          :class-name="productClass"
          :product="product"
          :product-size="productSize"
        />
      </SwiperSlide>
    </Swiper>
    <button
      v-if="
        (navigation && totalSlides > sliderRef?.params?.slidesPerView) ||
        sliderRef?.params?.slidesPerView === 'auto'
      "
      aria-label="Previous"
      class="absolute left-1 top-[30%] z-[2] -translate-y-1/2 opacity-0 transition group-hover:opacity-100 sm:left-4 sm:top-1/2"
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
      v-if="
        (navigation && totalSlides > sliderRef?.params?.slidesPerView) ||
        sliderRef?.params?.slidesPerView === 'auto'
      "
      aria-label="Next"
      class="absolute right-1 top-[30%] z-[2] -translate-y-1/2 opacity-0 transition group-hover:opacity-100 sm:right-4 sm:top-1/2"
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
  <section v-else>
    <p>{{ $t("No Products Found") }}</p>
  </section>
</template>

<style scoped>
.swiper-slide {
  width: auto;
  margin-right: 1.5rem;
}
</style>
