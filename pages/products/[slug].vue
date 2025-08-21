<script setup>
const { slug } = useRoute().params;
</script>
<template>
  <!-- eslint-disable vue/no-multiple-template-root -->
  <!-- pagination -->
  <!-- <Suspense>
    <template #default>
      <PaginationLinks />
    </template>
    <template #fallback>
      <LoadingPagination />
    </template>
  </Suspense> -->
  <section class="container mb-6 grid grid-cols-12 items-start gap-6">
    <Suspense>
      <template #default>
        <ProductDetails :slug="slug" />
      </template>
      <template #fallback>
        <LoadingProductDetails />
      </template>
    </Suspense>
    <Suspense>
      <template #default>
        <ProductDetailsRelated :slug="slug" />
      </template>
      <template #fallback>
        <LoadingProductDetailsRelated />
      </template>
    </Suspense>
  </section>
  <Suspense>
    <template #default>
      <YouMayLikeSection :slug="slug" />
    </template>
    <template #fallback>
      <LoadingProductSection />
    </template>
  </Suspense>
</template>
