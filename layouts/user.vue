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
  <section
    class="container mt-2 grid grid-cols-1 items-start gap-4 md:grid-cols-12"
  >
    <div class="md:col-span-3">
      <!-- NOTE: Suspense causes warning in the console -->
      <!-- <Suspense>
        <template #default>
          <UserSidebar />
        </template>
        <template #fallback>
          <LoadingUserSidebar />
        </template>
      </Suspense> -->
      <UserSidebar />
    </div>
    <div class="md:col-span-9">
      <slot />
    </div>
  </section>
  <ProductDetailsPopup />
  <ContactUsButton />
</template>
