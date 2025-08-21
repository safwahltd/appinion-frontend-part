<script setup>
const { section } = defineProps({
  section: {
    type: Object,
    required: true,
  },
});
const translate = useTranslateField();
const selectedCategory = ref(section?.categories[0]?.slug);
const description = computed(() => translate(section.desc, section.desc_bn));

const products = ref([]);
const { data } = await useServerFetch("/products", {
  query: {
    category: selectedCategory.value,
  },
});
products.value = data.value?.data?.products?.data;

const handleChange = async () => {
  const data = await useLiveFetch("/products", {
    query: {
      category: selectedCategory.value,
    },
  });
  products.value = data?.data?.products?.data;
};
</script>
<template>
  <section class="container mx-auto mb-10">
    <div
      class="rounded-2xl bg-white p-5 text-center shadow sm:rounded-[2.5rem] sm:p-10"
    >
      <ImageComponent
        v-if="section?.img_url"
        width="1240"
        height="300"
        :src="section?.img_url"
        alt="New Arrival"
        class-name="w-full object-cover rounded-md sm:rounded-3xl mb-6 aspect-[1240/300]"
      />
      <h2 class="mb-3 text-xl font-semibold text-primary sm:mb-6 sm:text-3xl">
        {{ translate(section?.title, section?.title_bn) }}
      </h2>
      <!-- eslint-disable-next-line vue/no-v-html -->
      <div class="mb-6 text-base sm:text-xl" v-html="description" />
      <div
        v-if="section.categories"
        class="mb-6 flex gap-1 overflow-x-auto py-2 xsm:justify-center sm:gap-4 sm:py-0"
      >
        <div v-for="category in section.categories" :key="`${category.id}`">
          <input
            :id="`${section.id}-${category.id}`"
            v-model="selectedCategory"
            name="category"
            type="radio"
            :value="category?.slug"
            class="hidden"
            @change="handleChange"
          />
          <label
            tabindex="0"
            :for="`${section.id}-${category.id}`"
            class="inline-block cursor-pointer justify-center text-nowrap rounded-full border border-[#EFEEF8] px-3 py-1 text-sm font-medium transition ease-in sm:px-6 sm:py-3 sm:text-base"
            :class="{
              'bg-primary text-white': category?.slug === selectedCategory,
            }"
          >
            {{ translate(category.name, category.name_bn) }}
          </label>
        </div>
      </div>
      <div class="text-start">
        <ProductBanner :navigation="true" :products="products" />
      </div>

      <NuxtLink
        v-if="products?.length"
        :to="{ path: '/products', query: { category: selectedCategory } }"
        class="jusitfy-center inline-flex h-9 items-center rounded-full border border-stroke bg-[#FBFBFF] px-4 text-sm font-light sm:text-base"
        :aria-label="`See more products from ${selectedCategory}`"
      >
        {{ $t("See more") }}
        <span class="sr-only">
          {{ `See more products from ${selectedCategory}` }}
        </span>
      </NuxtLink>
    </div>
  </section>
</template>
