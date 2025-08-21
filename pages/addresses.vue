<script setup>
definePageMeta({
  layout: "user",
  middleware: "logged-in",
});
</script>
<template>
  <Suspense>
    <template #default>
      <UserAddressTable />
    </template>
    <template #fallback>
      <LoadingTable />
    </template>
  </Suspense>
</template>
