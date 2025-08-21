<script setup>
definePageMeta({
  layout: "user",
  middleware: "logged-in",
});
</script>
<template>
  <div>
    <h1 class="mb-5 text-xl font-black text-primary">{{ $t("Wishlist") }}</h1>
    <Suspense>
      <template #default>
        <ProductWishlistTable />
      </template>
      <template #fallback>
        <LoadingTable />
      </template>
    </Suspense>
  </div>
</template>
