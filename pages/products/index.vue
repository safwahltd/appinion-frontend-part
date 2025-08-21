<script setup>
useSeoMeta({
  title: "Products",
});
</script>
<!-- eslint-disable vue/no-multiple-template-root -->
<template>
  <!-- <section class="container mb-5">
    <Suspense>
      <template #default>
        <PaginationLinks />
      </template>
      <template #fallback>
        <LoadingPagination />
      </template>
    </Suspense>
  </section> -->
  <section class="container">
    <Suspense>
      <template #default>
        <ProductFilters />
      </template>
      <template #fallback>
        <div class="skeleton mb-6 h-16 w-full" />
      </template>
    </Suspense>
    <Suspense>
      <template #default>
        <ProductList />
      </template>
      <template #fallback>
        <div
          class="mb-20 grid gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
        >
          <LoadingProduct v-for="n in 4" :key="n" class-name="sm:w-full" />
        </div>
      </template>
    </Suspense>
    <!-- products -->
  </section>
</template>
