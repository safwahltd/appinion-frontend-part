<script setup>
const route = useRoute();
const currentPage = ref(1);
const requestQuery = reactive({ per_page: 8, page: currentPage.value });

const buildQuery = (query) => {
  if (query.category) {
    requestQuery.category = query.category;
  } else {
    useUnset(requestQuery, "category");
  }
  if (query.brand) {
    requestQuery.brand = query.brand;
  } else {
    useUnset(requestQuery, "brand");
  }
  if (query.sort) {
    requestQuery.sort = query.sort;
  } else {
    useUnset(requestQuery, "sort_by_latest");
  }
  if (query.availability) {
    requestQuery.available_only = Number(query.availability);
  } else {
    useUnset(requestQuery, "available_only");
  }
  if (query.min || query.min === 0) {
    requestQuery.price_min = Number(query.min);
  } else {
    useUnset(requestQuery, "price_min");
  }
  if (query.max || query.max === 10000) {
    requestQuery.price_max = Number(query.max);
  } else {
    useUnset(requestQuery, "price_max");
  }
  if (query.search) {
    requestQuery.search = query.search;
  } else {
    useUnset(requestQuery, "search");
  }
  if (query.productSlugs) {
    requestQuery.product_slugs = query.productSlugs;
  } else {
    useUnset(requestQuery, "product_slugs");
  }
  if (query.highlight) {
    requestQuery.highlight = query.highlight;
  } else {
    useUnset(requestQuery, "highlight");
  }
  if (query.tag) {
    requestQuery.tag = query.tag;
  } else {
    useUnset(requestQuery, "tag");
  }
};

const { products, minPrice, maxPrice, priceRange } = useProducts();
const hasNextPage = ref(false);
buildQuery(route.query);
const { data } = await useServerFetch("/products", {
  query: { ...requestQuery },
});
products.value = data.value?.data?.products?.data;
minPrice.value = data.value?.data?.min_price;
maxPrice.value = data.value?.data?.max_price;

if (route.query.min || route.query.max) {
  priceRange.value = [route.query.min, route.query.max];
} else {
  priceRange.value = [data.value?.data?.min_price, data.value?.data?.max_price];
}

hasNextPage.value = data.value?.data?.products?.next_page_url ? true : false;
if (
  data.value?.data?.products?.next_page_url &&
  data.value?.data?.products?.current_page
) {
  currentPage.value = data.value?.data?.products.current_page + 1;
}

const fetchProducts = async (query) => {
  const data = await useLiveFetch("/products", {
    query: { ...query },
  });
  hasNextPage.value = data?.data?.products?.next_page_url ? true : false;
  if (
    data?.data?.products?.next_page_url &&
    data?.data?.products?.current_page
  ) {
    currentPage.value = data?.data.products?.current_page + 1;
  }

  if (query.price_min || query.price_max) {
    priceRange.value = [query.price_min, query.price_max];
  } else {
    minPrice.value = data?.data?.min_price;
    maxPrice.value = data?.data?.max_price;
    priceRange.value = [data?.data?.min_price, data?.data?.max_price];
  }

  return data?.data?.products?.data || [];
};
// watch query params
watch(
  () => route.query,
  async (newQuery) => {
    buildQuery(newQuery);
    products.value = await fetchProducts(requestQuery);
  },
  { immediate: false },
);
const endOfList = ref(null);

const { fetchWishlist } = useWishlist();
await fetchWishlist();

// Get the tracking function from the plugin
const { $gtag } = useNuxtApp();

// Keep track of already tracked products to avoid duplicates
const trackedProductCount = ref(0);

// Track view_item_list when products are loaded
const trackProductList = (productList, startIndex = 0, isLoadMore = false) => {
  if (productList?.length && typeof $gtag === "function") {
    const itemsToTrack = productList.map((product, index) => ({
      item_id: getProductId(product),
      item_name: product.name,
      item_category: product.categories?.[0]?.name,
      item_brand: product.brand?.name,
      price: parseFloat(product.selling_price || 0),
      index: startIndex + index,
      custom_product_id: getProductId(product),
    }));

    const listName = isLoadMore
      ? `Product List Page - Load More (Page ${Math.floor(startIndex / 8) + 1})`
      : "Product List Page";

    const trackingData = {
      item_list_id: "product_list",
      item_list_name: listName,
      items: itemsToTrack,
    };

    // // Debug tracking
    // if (import.meta.dev) {
    //   console.log("Tracking view_item_list:", {
    //     event: "view_item_list",
    //     productCount: productList.length,
    //     startIndex: startIndex,
    //     isLoadMore: isLoadMore,
    //     listName: listName,
    //     trackingData: trackingData,
    //     rawProducts: productList,
    //   });
    // }

    $gtag("view_item_list", trackingData);
  }
};

// Track initial product list view and filter changes
watch(
  products,
  (newProducts) => {
    if (newProducts?.length) {
      // Only track initial load and filter changes here
      // Infinite scroll tracking is handled in onMounted
      if (trackedProductCount.value === 0) {
        trackProductList(newProducts.slice(0, 20), 0, false);
        trackedProductCount.value = Math.min(newProducts.length, 20);
      }
    } else {
      // Reset counter when no products
      trackedProductCount.value = 0;
    }
  },
  { immediate: true },
);

// Reset tracking counter when route query changes (filters/search)
watch(
  () => route.query,
  () => {
    trackedProductCount.value = 0;
  },
);

onMounted(() => {
  observeElement(endOfList.value, async () => {
    if (hasNextPage.value) {
      try {
        // loadingMore.value = true;
        const nextProducts = await fetchProducts({
          ...requestQuery,
          page: currentPage.value,
        });

        // Add products to the main array first
        products.value = [...products.value, ...nextProducts];

        // Track the new products after they're added and visible
        if (nextProducts?.length) {
          trackProductList(nextProducts, trackedProductCount.value, true);
          trackedProductCount.value += nextProducts.length;
        }
      } catch (error) {
      } finally {
        // loadingMore.value = false;
      }
    }
  });
});
</script>
<template>
  <div class="mb-6">
    <div
      v-if="products?.length"
      class="grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-4"
    >
      <ProductSingle
        v-for="product in products"
        :key="`${product.id}`"
        class-name="sm:w-full"
        :product="product"
      />
    </div>
    <NotFound v-else :text="$t('No Products Found')" />
  </div>
  <div ref="endOfList" class="">&nbsp;</div>
  <div
    v-if="hasNextPage"
    class="mb-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
  >
    <LoadingProduct v-for="n in 4" :key="`${n}`" />
  </div>
</template>
