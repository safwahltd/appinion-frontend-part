<script setup>
// const { isHomepage, limit } = defineProps({
//   isHomepage: {
//     type: Number,
//     default: 0,
//   },
//   limit: {
//     type: Number,
//     default: 5,
//   },
// });
// const { data } = await useServerFetch(`/${isHomepage}/${limit}`);
const data = { data: [1, 3, 4, 5, 6, 7, 8] };

const sliderRef = ref(null);
</script>
<template>
  <section v-if="data?.data?.length" class="container mb-10">
    <div class="mx-auto rounded-[2.5rem] bg-white p-10 text-center">
      <h3 class="mb-6 text-3xl font-semibold text-primary">Customer Reviews</h3>
      <p class="mb-6 text-xl">
        Recent Rave Reviews from Our Delighted Customers
      </p>
      <div class="group relative mb-6 text-start">
        <Swiper
          :modules="[SwiperAutoplay, SwiperEffectCreative, SwiperPagination]"
          :loop="true"
          :autoplay="{
            delay: 8000,
            disableOnInteraction: true,
          }"
          :breakpoints="{
            0: {
              slidesPerView: 1,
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
          <SwiperSlide v-for="item in 10" :key="item.id">
            <div
              class="flex flex-col items-center gap-4 rounded-2xl border border-stroke p-5 md:p-10"
            >
              <ImageComponent
                class-name="max-w-[7.5rem] aspect-square"
                :src="``"
                :alt="``"
              />
              <div class="flex gap-2">
                <NuxtIcon
                  v-for="n in 5"
                  :key="n"
                  name="kid_star"
                  class="text-[#FFBF47]"
                />
              </div>
              <p class="text-center">
                Morem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
                vulputate libero et velit interdum, ac aliquet odio mattis.
                Class aptent taciti sociosqu ad litora torquent per conubia
                nostra, per inceptos himenaeos.
              </p>
              <h5 class="font-semibold text-secondary">Selina Akter</h5>
            </div>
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
        to="/customer-reviews"
        class="jusitfy-center inline-flex h-9 items-center rounded-full border border-[#EFEEF8] bg-[#FBFBFF] px-4 font-light"
      >
        See more
        <span class="sr-only">See More Customer Reviews</span>
      </NuxtLink>
    </div>
  </section>
</template>
