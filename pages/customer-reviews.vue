<template>
  <div>
    <Suspense>
      <template #default>
        <ReviewsList />
      </template>
      <template #fallback>
        <LoadingReviewsSection />
      </template>
    </Suspense>
  </div>
</template>
