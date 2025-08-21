<script setup>
const { slug } = defineProps({
  slug: {
    type: String,
    required: true,
  },
});

const products = ref([]);
const { data } = await useServerFetch(`/products/${slug}/recommended-products`);

products.value = Object.values(data.value?.data);

const { category: selectedCategory } = useRoute().query;

// Get the tracking function from the plugin
const { $gtag } = useNuxtApp();

// Track view_item_list event for recommended products
watch(
  products,
  (newProducts) => {
    if (newProducts?.length && $gtag && typeof $gtag === "function") {
      const recommendedItems = newProducts.map((product, index) => ({
        item_id: getProductId(product),
        item_name: product.name,
        item_category: product.categories?.[0]?.name ?? "",
        item_category2: product.categories?.[1]?.name ?? "",
        item_category3: product.categories?.[2]?.name ?? "",
        item_brand: product.brand?.name || "",
        price: parseFloat(product.selling_price || 0),
        item_variant:
          getProductVariantName(product, getProductVariantId(product)) || "",
        index: index + 1,
        custom_product_id: getProductId(product),
        custom_variant_id: getProductVariantId(product),
      }));

      $gtag("view_item_list", {
        item_list_id: "recommended_products",
        item_list_name: "You May Also Like",
        items: recommendedItems,
      });
    }
  },
  { immediate: true },
);
</script>
<template>
  <section v-if="products?.length" class="container mx-auto mb-10">
    <div
      class="rounded-2xl bg-white p-5 text-center sm:rounded-[2.5rem] sm:p-10"
    >
      <h3 class="mb-3 text-xl font-semibold text-primary sm:mb-6 sm:text-3xl">
        {{ $t("You May Also Like") }}
      </h3>
      <p class="mb-6 text-base sm:text-xl">
        {{ $t("Discover More, Recommended for You") }}
      </p>

      <div class="text-start">
        <ProductBanner :navigation="true" :products="products" />
      </div>

      <NuxtLink
        v-if="products?.length"
        :to="{ path: '/products', query: { category: selectedCategory } }"
        class="jusitfy-center inline-flex h-9 items-center rounded-full border border-[#EFEEF8] bg-[#FBFBFF] px-4 font-light"
      >
        {{ $t("See more") }}
      </NuxtLink>
    </div>
  </section>
</template>
