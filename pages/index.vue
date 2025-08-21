<script setup>
useSeoMeta({
  title: "Home",
  ogTitle: "Home",
});
</script>
<template>
  <main>
    <section class="container mx-auto mb-4">
      <Suspense>
        <template #default>
          <HomeBanners />
        </template>
        <template #fallback>
          <LoadingBanner />
        </template>
      </Suspense>
    </section>
    <section class="container mx-auto mb-10">
      <Suspense>
        <template #default>
          <HomeBannersSmall />
        </template>
        <template #fallback>
          <LoadingBanner />
        </template>
      </Suspense>
    </section>
    <Suspense>
      <template #default>
        <HomeOfferSection />
      </template>
      <template #fallback>
        <section class="container mx-auto mb-4">
          <LoadingOfferSection />
        </section>
      </template>
    </Suspense>
    <Suspense>
      <template #fallback><LoadingCategorySection /></template>
      <template #default>
        <CategorySection class="mb-10" :limit="12" />
      </template>
    </Suspense>
    <Suspense>
      <template #default>
        <ProductSections />
      </template>
      <template #fallback>
        <LoadingProductSection />
      </template>
    </Suspense>
    <Suspense>
      <template #fallback>
        <LoadingBrandsSection />
      </template>
      <template #default>
        <BrandsSection />
      </template>
    </Suspense>
    <Suspense>
      <template #default>
        <ReviewsSection :is-homepage="1" :limit="6" />
      </template>
      <template #fallback>
        <LoadingReviewsSection />
      </template>
    </Suspense>
    <Suspense>
      <template #default>
        <ArticleSection />
      </template>
      <template #fallback><LoadingArticleList /></template>
    </Suspense>
    <Suspense>
      <template #fallback>Loading...</template>
      <template #default>
        <OrderSection />
      </template>
    </Suspense>
    <Suspense>
      <template #default>
        <FeaturesSection />
      </template>
      <template #fallback>
        <LoadingFeaturesSection />
      </template>
    </Suspense>
    <Suspense>
      <template #default>
        <GlobalPopups />
      </template>
      <template #fallback>
        <p>Loading Popups...</p>
      </template>
    </Suspense>
  </main>
</template>
