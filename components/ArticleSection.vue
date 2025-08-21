<script setup>
const sliderRef = ref(null);
const currentPage = ref(1);

function getRef(swiperInstance) {
  sliderRef.value = swiperInstance;
}

const settings = useSettings();
const articles = ref(null);
if (settings.value?.website_settings?.article_section_on === "1") {
  const { data: fetchedData } = await useServerFetch(
    "/articles?show_in_home_page=1",
    {
      query: { page: currentPage.value, limit: 8 },
    },
  );
  articles.value = fetchedData.value;
}
</script>
<template>
  <section
    v-if="settings?.website_settings?.article_section_on === '1'"
    class="container mx-auto mb-10"
  >
    <div
      class="rounded-2xl bg-white p-5 text-center shadow sm:rounded-[2.5rem] sm:p-10"
    >
      <h2 class="mb-3 text-xl font-semibold text-primary sm:mb-6 sm:text-3xl">
        {{ $t("Insightful Articles") }}
      </h2>
      <p class="mb-6 text-base sm:text-xl">
        {{ $t("Informative Reads, Explore Our Beauty Blogs") }}
      </p>

      <div class="group relative mb-6">
        <Swiper
          :modules="[SwiperAutoplay, SwiperEffectCreative, SwiperPagination]"
          :autoplay="{
            delay: 8000,
            disableOnInteraction: true,
          }"
          :loop="true"
          :pagination="false"
          :breakpoints="{
            0: {
              slidesPerView: 2,
              spaceBetween: 24,
            },

            768: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
            1320: {
              slidesPerView: 4,
              spaceBetween: 24,
            },
          }"
          @swiper="getRef"
        >
          <SwiperSlide
            v-for="article in articles?.data?.data"
            :key="`${article?.id}`"
          >
            <ArticleSingle :article="article" />
          </SwiperSlide>
        </Swiper>
        <button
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
      </div>

      <NuxtLink
        to="/articles"
        class="jusitfy-center inline-flex h-9 items-center rounded-full border border-stroke bg-[#FBFBFF] px-4 text-sm font-light sm:text-base"
      >
        {{ $t("See more") }}
        <span class="sr-only">See More Articles</span>
      </NuxtLink>
    </div>
  </section>
</template>
