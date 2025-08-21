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
        <DashboardTable />
      </template>
      <template #fallback>
        <LoadingDashboardTable />
      </template>
    </Suspense>
  </div>
</template>
