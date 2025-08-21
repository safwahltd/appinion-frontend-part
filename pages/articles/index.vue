<template>
  <section class="container mx-auto mb-10">
    <div
      class="rounded-2xl bg-white p-5 text-center sm:rounded-[2.5rem] sm:p-10"
    >
      <h3 class="mb-3 text-xl font-semibold text-primary sm:mb-6 sm:text-3xl">
        {{ $t("Articles") }}
      </h3>
      <p class="mb-6 text-base sm:text-xl">
        {{ $t("Informative Reads, Explore Our Beauty Blogs") }}
      </p>

      <Suspense>
        <template #default>
          <ArticleList />
        </template>
        <template #fallback>
          <LoadingArticleList />
        </template>
      </Suspense>
    </div>
  </section>
</template>
