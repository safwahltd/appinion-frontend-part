<template>
  <Suspense>
    <template #default>
      <ArticleDetails />
    </template>
    <template #fallback>
      <LoadingArticleDetails />
    </template>
  </Suspense>
</template>
