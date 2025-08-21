<script setup>
const { data } = await useServerFetch(`/offer-banners/0/0`);
useSeoMeta({
  title: "Offers",
});
</script>
<template>
  <section class="container mb-10">
    <div class="mx-auto rounded-[2.5rem] bg-white p-10 text-center">
      <h3 class="mb-3 text-xl font-semibold text-primary sm:mb-6 sm:text-3xl">
        {{ $t("Offers") }}
      </h3>

      <p class="mb-6 text-base sm:text-xl">
        {{ $t("Discover and indulge in the products you love.") }}
      </p>

      <div class="mb-6 grid grid-cols-2 gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <div v-for="item in data" :key="`${item.id}`">
          <NuxtLink
            :to="{
              path: '/products',
              query: { productSlugs: item.product_slugs.toString() },
            }"
          >
            <ImageComponent
              width="400"
              height="200"
              :src="item?.banner_img_url"
              :alt="item?.name || 'Safwah Mart'"
              class-name="w-full aspect-[400/200] rounded-3xl"
            />
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
