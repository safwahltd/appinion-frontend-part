<script setup>
definePageMeta({
  layout: "user",
  middleware: "logged-in",
});
</script>
<template>
  <div>
    <Suspense>
      <template #default>
        <OrderDetailsTable />
      </template>
      <template #fallback>
        <LoadingTable />
      </template>
    </Suspense>
  </div>
</template>
