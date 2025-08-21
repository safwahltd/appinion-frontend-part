<script setup>
const { data } = await useServerFetch("/brands");
const translate = useTranslateField();

useSeoMeta({
  title: "Brands",
});
</script>
<template>
  <section class="container mb-10">
    <div class="mx-auto rounded-[2.5rem] bg-white p-10 text-center shadow">
      <h3 class="mb-3 text-xl font-semibold text-primary sm:mb-6 sm:text-3xl">
        {{ $t("Our Brands") }}
      </h3>
      <p class="mb-6 text-base sm:text-xl">
        {{ $t("World-Renowned Beauty Brands Delivered to Your Doorstep") }}
      </p>

      <div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        <div v-for="brand in data?.data" :key="`${brand.id}`" class="relative">
          <NuxtLink :to="{ path: '/products', query: { brand: brand.slug } }">
            <ImageComponent
              width="200"
              height="200"
              :src="`${brand.logo_url}`"
              class="aspect-square w-full rounded-2xl border border-stroke"
              :alt="translate(brand.name, brand.name_bn)"
            />
          </NuxtLink>
          <div
            class="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-stroke bg-[#FBFBFF] px-3 py-1"
          >
            {{ $n(brand.products_count, "integer") }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
