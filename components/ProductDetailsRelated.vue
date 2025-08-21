<script setup>
const { slug } = defineProps({
  slug: {
    type: String,
    required: true,
  },
});

const { data } = await useServerFetch(`/products/${slug}/related-products`);
const relatedProducts = computed(() => data.value?.data);

// Get the tracking function from the plugin
const { $gtag } = useNuxtApp();

// Track view_item_list event for related products
watch(
  relatedProducts,
  (newProducts) => {
    if (newProducts?.length && $gtag && typeof $gtag === "function") {
      const relatedItems = newProducts.map((product, index) => ({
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
        item_list_id: "related_products",
        item_list_name: "Related Products",
        items: relatedItems,
      });
    }
  },
  { immediate: true },
);
</script>
<template>
  <div
    v-if="relatedProducts?.length || useSize(relatedProducts) > 0"
    class="col-span-12 overflow-hidden rounded-2xl bg-white lg:col-span-3"
  >
    <div class="mb-2 bg-primary p-4 text-center font-semibold text-white">
      {{ $t("Related Products") }}
    </div>
    <div class="grid grid-cols-2 gap-8 lg:grid-cols-1">
      <ProductSingle
        v-for="product in relatedProducts"
        :key="`${product?.id}`"
        class-name="border-none hover:border-stroke sm:w-full overflow-hidden"
        :product="product"
      />
    </div>
  </div>
</template>
