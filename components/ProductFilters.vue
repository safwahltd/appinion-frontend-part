<script setup>
import VueSlider from "vue-3-slider-component";

const { data: categories } = await useServerFetch("/categories", {
  query: {
    sub_category: 1,
  },
});
// const categories = useCategories();
const { data: brands } = await useServerFetch("/brands");
const route = useRoute();

const selectedCategory = ref("");
const selectedBrand = ref("");
const selectedSort = ref("");
const selectedAvailability = ref("");

const { maxPrice, minPrice, priceRange } = useProducts();

const resetPriceRange = () => {
  useUnset(route.query, "min");
  useUnset(route.query, "max");
};

const filterByCategory = async (e) => {
  resetPriceRange();

  // add query params
  await navigateTo({
    path: "/products",
    query: {
      ...route.query,
      category: e.target.value,
    },
  });
};
const filterByBrand = async (e) => {
  resetPriceRange();

  await navigateTo({
    path: "/products",
    query: {
      ...route.query,
      brand: e.target.value ?? "",
    },
  });
};

const filterBySort = async (e) => {
  await navigateTo({
    path: "/products",
    query: {
      ...route.query,
      sort: e.target.value ?? "",
    },
  });
};

const filterByAvailability = async (e) => {
  await navigateTo({
    path: "/products",
    query: {
      ...route.query,
      availability: e.target.value ?? "",
    },
  });
};

const timer = ref(null);
const filterByPrice = async (value) => {
  //
  if (timer.value) {
    clearTimeout(timer.value);
  }
  timer.value = setTimeout(async () => {
    await navigateTo({
      path: "/products",
      query: {
        ...route.query,
        min: value[0],
        max: value[1],
      },
    });
  }, 500);
};

watch(
  () => route.query,
  async (newQuery) => {
    selectedCategory.value = newQuery.category ?? "";
    selectedBrand.value = newQuery.brand ?? "";
    selectedSort.value = newQuery.sort ?? "";
    selectedAvailability.value = newQuery.availability ?? "";
    // if (newQuery.min) {
    //   priceRange.value[0] = Number(newQuery.min);
    // }
    // if (newQuery.max) {
    //   priceRange.value[1] = Number(newQuery.max);
    // }
  },
  { immediate: true },
);

const translate = useTranslateField();
const { n } = useI18n();
const priceFormatter = (value) => {
  return n(Number(value), "integer");
};
</script>
<template>
  <div
    class="mb-6 flex flex-col gap-6 rounded-2xl border border-stroke bg-white px-6 py-4 lg:flex-row lg:items-center"
  >
    <div class="text-nowrap font-semibold text-primary">
      {{ $t("Filter By") }}:
    </div>
    <div
      class="grid w-full grid-cols-2 items-center gap-6 lg:grid-cols-4 xl:grid-cols-5"
    >
      <select
        v-model="selectedCategory"
        class="select w-full border-grey px-3 py-0 focus:outline-none"
        @change="filterByCategory"
      >
        <option value="">{{ $t("All Categories") }}</option>
        <option
          v-for="category in categories?.data"
          :key="`${category.id}`"
          :value="category.slug"
        >
          {{ translate(category.name, category.name_bn) }}
        </option>
      </select>
      <select
        v-model="selectedBrand"
        class="select w-full border-grey px-3 py-0 focus:outline-none"
        @change="filterByBrand"
      >
        <option value="">{{ $t("All Feature Brands") }}</option>
        <option
          v-for="brand in brands?.data"
          :key="`${brand.id}`"
          :value="brand.slug"
        >
          {{ translate(brand.name, brand.name_bn) }}
        </option>
      </select>
      <select
        v-model="selectedSort"
        class="select w-full border-grey px-3 py-0 focus:outline-none"
        @change="filterBySort"
      >
        <option disabled value="">{{ $t("Sort by") }}</option>
        <option value="sort_by_latest">{{ $t("Sort by Latest") }}</option>
        <option value="sort_by_oldest">{{ $t("Sort by Oldest") }}</option>
        <option value="name_asc">{{ $t("Sort by A to Z") }}</option>
        <option value="name_desc">{{ $t("Sort by Z to A") }}</option>
        <option value="price_high_to_low">{{ $t("Price High to Low") }}</option>
        <option value="price_low_to_high">{{ $t("Price Low to High") }}</option>
      </select>
      <select
        v-model="selectedAvailability"
        class="select w-full border-grey px-3 py-0 focus:outline-none"
        @change="filterByAvailability"
      >
        <option disabled value="">{{ $t("Availability") }}</option>
        <option value="0">{{ $t("All Products") }}</option>
        <option value="1">{{ $t("Available Products") }}</option>
      </select>
      <div
        class="col-span-2 flex gap-2 text-nowrap font-semibold text-primary lg:col-span-1"
      >
        <div>{{ $t("Price Range") }}:</div>
        <div class="srink-0 w-full">
          <!-- <pre>{{ priceRange[0] }}</pre>
          <pre>{{ priceRange[1] }}</pre> -->
          <ClientOnly>
            <VueSlider
              v-model="priceRange"
              :min="Number(minPrice)"
              :max="Number(maxPrice)"
              tooltip="always"
              tooltip-placement="bottom"
              :tooltip-formatter="priceFormatter"
              @change="filterByPrice"
            />
          </ClientOnly>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.select {
  min-height: 34px;
  height: 34px;
}
</style>
