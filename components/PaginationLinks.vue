<script setup>
const { data } = await useServerFetch("/categories");
const categories = useCategories("categories");
categories.value = data;
const route = useRoute();
const selectedCategory = computed(() => {
  if (route.query.category) {
    return useFind(categories.value.data, { id: Number(route.query.category) });
  } else {
    return null;
  }
});
const translate = useTranslateField();
</script>
<template>
  <div
    v-if="selectedCategory"
    class="mb-2 flex flex-wrap items-center gap-2 rounded-2xl border border-stroke bg-white px-6 py-4"
  >
    <NuxtLink
      to="/"
      class="flex items-center font-semibold text-primary hover:underline"
    >
      <NuxtIcon name="home" class="me-2 text-[1.25rem]" />
      {{ $t("Home") }}
    </NuxtLink>
    <NuxtIcon name="chevron_right" class="text-base" />
    <NuxtLink to="/" class="hover:underline"> Category </NuxtLink>
    <NuxtIcon name="chevron_right" class="text-base" />
    <NuxtLink
      :to="{ path: '/products', query: { category: selectedCategory.id } }"
      class="hover:underline"
    >
      {{ translate(selectedCategory.name, selectedCategory.name_bn) }}
    </NuxtLink>
  </div>
</template>
