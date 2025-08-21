<script setup>
const { isHomepage, limit } = defineProps({
  isHomepage: {
    type: Number,
    default: 1,
  },
  limit: {
    type: Number,
    default: 6,
  },
});
const sliderRef = ref(null);
const settings = useSettings();
const customerReviews = ref(null);
if (settings.value?.website_settings?.testimonial_section_on === "1") {
  const { data: fetchedData } = await useServerFetch(
    `/testimonial-review/${isHomepage}/${limit}`,
  );
  customerReviews.value = fetchedData.value;
}
</script>
<template>
  <section v-if="customerReviews?.data?.length" class="container mb-10">
    <div class="mx-auto rounded-[2.5rem] bg-white p-10 text-center shadow">
      <h2 class="mb-3 text-xl font-semibold text-primary sm:mb-6 sm:text-3xl">
        {{ $t("Customer Reviews") }}
      </h2>
      <p class="mb-6 text-base sm:text-xl">
        {{ $t("Recent Rave Reviews from Our Delighted Customers") }}
      </p>
      <div class="group relative mb-6 text-start">
        <Swiper
          :modules="[SwiperAutoplay, SwiperEffectCreative, SwiperPagination]"
          :loop="
            customerReviews?.data?.length >=
            2 * sliderRef?.params?.slidesPerView
              ? true
              : false
          "
          :autoplay="{
            delay: 8000,
            disableOnInteraction: true,
          }"
          :breakpoints="{
            0: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            1360: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
          }"
          @swiper="(swiper) => (sliderRef = swiper)"
        >
          <SwiperSlide v-for="review in customerReviews?.data" :key="review.id">
            <ImageComponent
              width="400"
              height="400"
              class-name="w-full aspect-square rounded-2xl"
              :src="review?.img_url"
              :alt="`Safwah Mart Customer Review`"
            />
          </SwiperSlide>
        </Swiper>
        <button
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
        v-if="limit !== 0"
        to="/customer-reviews"
        class="jusitfy-center inline-flex h-9 items-center rounded-full border border-stroke bg-[#FBFBFF] px-4 text-sm font-light sm:text-base"
      >
        {{ $t("See more") }}
        <span class="sr-only">See More Customer Reviews</span>
      </NuxtLink>
    </div>
  </section>
</template>
