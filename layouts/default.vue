<script setup>
const settings = useSettings();
useSeoMeta({
  titleTemplate: (titleChunk) => {
    return titleChunk
      ? `${titleChunk} | ${settings.value?.company_settings?.company_title}`
      : `${settings.value?.company_settings?.company_title}`;
  },
  description: settings?.value?.seo_settings?.meta_description,
  ogDescription: settings?.value?.seo_settings?.meta_description,
  keywords: settings?.value?.seo_settings?.meta_keyword,
  ogSiteName: settings.value?.company_settings?.company_name,
  author: "Appinion BD Limited. https://appinionbd.com",
});
</script>
<!-- eslint-disable vue/no-multiple-template-root -->
<template>
  <Suspense>
    <template #default>
      <HeaderSection />
    </template>
    <template #fallback>
      <LoadingHeaderSection />
    </template>
  </Suspense>
  <slot />
  <Suspense>
    <template #default>
      <FooterSection />
    </template>
    <template #fallback>
      <p>Loading...</p>
    </template>
  </Suspense>
  <ProductDetailsPopup />
  <ContactUsButton />
  <ScrollToTopButton />
</template>
