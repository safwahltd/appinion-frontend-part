<script setup>
useSeoMeta({
  title: "Checkout",
});
</script>
<template>
  <Suspense>
    <template #default>
      <CheckoutPage />
    </template>
    <template #fallback>
      <LoadingCheckoutPage />
    </template>
  </Suspense>
</template>
