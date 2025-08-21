<script setup>
definePageMeta({
  layout: "user",
});
</script>
<template>
  <div>
    <Suspense>
      <template #default>
        <ReviewsTable />
      </template>
      <template #fallback>
        <LoadingTable />
      </template>
    </Suspense>
  </div>
</template>
