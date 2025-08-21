<template>
  <Suspense>
    <template #default>
      <CategorySection :limit="-1" />
    </template>
    <template #fallback>
      <LoadingCategorySection />
    </template>
  </Suspense>
</template>
