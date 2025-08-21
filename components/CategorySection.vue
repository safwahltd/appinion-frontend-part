<script setup>
const { limit } = defineProps({
  limit: {
    type: Number,
    default: -1,
  },
});
const settings = useSettings();
const data = ref(null);
const categories = computed(() => {
  if (limit === -1) {
    return data.value?.data;
  } else {
    return data.value?.data?.slice(0, limit);
  }
});

if (settings.value?.website_settings?.category_section_on === "1") {
  const { data: fetchedData } = await useServerFetch("/categories");
  data.value = fetchedData.value;
}

const translate = useTranslateField();

if (limit === -1) {
  useSeoMeta({
    title: "Category",
  });
}

const route = useRoute();
</script>
<template>
  <section
    v-if="settings?.website_settings?.category_section_on === '1'"
    class="container mx-auto"
    :class="{ 'mb-6': route.path !== '/' }"
  >
    <div class="rounded-[2.5rem] bg-white p-10 text-center shadow">
      <h2 class="mb-3 text-xl font-semibold text-primary sm:mb-6 sm:text-3xl">
        {{ $t("Shop By Category") }}
      </h2>
      <p class="mb-6 text-base sm:text-xl">
        {{ $t("Discover and indulge in the products you love.") }}
      </p>
      <div
        class="mb-6 grid grid-cols-2 gap-6 xsm:grid-cols-2 md:grid-cols-4 xl:grid-cols-6"
      >
        <div
          v-for="category in categories"
          :key="`${category.id}`"
          class="relative overflow-hidden rounded-2xl border border-stroke"
          :class="{ category: route.path === '/' }"
        >
          <NuxtLink
            :to="{ path: '/products', query: { category: category.slug } }"
          >
            <ImageComponent
              width="200"
              height="200"
              :src="`${category.img_url}`"
              alt="cat"
              class-name="rounded-2xl w-full aspect-square object-cover"
            />
          </NuxtLink>
          <span
            class="category-name absolute bottom-0 left-0 right-0 z-[2] py-1 text-center text-base font-semibold sm:py-3 sm:text-lg"
          >
            {{ translate(category.name, category.name_bn) }}
          </span>
        </div>
      </div>

      <NuxtLink
        v-if="limit !== -1"
        to="/categories"
        class="jusitfy-center inline-flex h-9 items-center rounded-full border border-stroke bg-[#FBFBFF] px-4 text-sm font-light sm:text-base"
        aria-label="Navigate to view all categories."
      >
        {{ $t("See more") }}
        <span class="sr-only">Navigate to view all categories.</span>
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
@media only screen and (max-width: 767px) {
  .category:nth-of-type(n + 5) {
    display: none;
  }
}
.category-name {
  background: radial-gradient(
    231% 135.8% at 0.9% 2.98%,
    rgba(255, 255, 255, 0.4) 0%,
    rgba(255, 255, 255, 0) 100%
  );
  backdrop-filter: blur(21px);
}
</style>
