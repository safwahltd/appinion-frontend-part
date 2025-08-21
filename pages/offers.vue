<template>
  <Suspense>
    <template #default>
      <OfferSection />
    </template>
    <template #fallback>
      <LoadingOfferSection />
    </template>
  </Suspense>
</template>
