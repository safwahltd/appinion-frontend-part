<template>
  <Suspense>
    <template #default>
      <BrandsList />
    </template>
    <template #fallback>
      <LoadingBrandsSection />
    </template>
  </Suspense>
</template>
