<script setup>
const articles = ref([]);
const currentPage = ref(1);
const route = useRoute();
const requestQuery = ref({
  page: currentPage.value,
  tags: route.query?.tags,
  limit: 8,
});
const { data } = await useServerFetch("/articles", {
  query: requestQuery,
});
articles.value = data.value?.data?.data ?? [];
const hasNextPage = ref(false);
const endOfList = ref(null);
hasNextPage.value = data.value?.data?.next_page_url ? true : false;

if (data.value?.data?.next_page_url && data.value?.data?.current_page) {
  currentPage.value = data.value.data.current_page + 1;
}
onMounted(() => {
  observeElement(endOfList.value, async () => {
    if (hasNextPage.value) {
      try {
        const data = await useLiveFetch("/articles", {
          query: { page: currentPage.value, limit: 8 },
        });
        hasNextPage.value = data?.data?.next_page_url ? true : false;
        if (data?.data?.next_page_url && data?.data?.current_page) {
          currentPage.value = data.data.current_page + 1;
        }
        articles.value = [...articles.value, ...(data?.data?.data ?? [])];
      } catch (error) {
        //
      }
    }
  });
});

watch(
  () => route.query,
  async (newQuery) => {
    const data = await useLiveFetch("/articles", {
      query: { page: currentPage.value, tags: newQuery?.tags, limit: 8 },
    });

    articles.value = data?.data?.data ?? [];
  },
);

useSeoMeta({
  title: "Articles",
});
</script>
<template>
  <div
    v-if="articles?.length"
    class="grid grid-cols-2 gap-6 md:grid-cols-2 lg:grid-cols-4"
  >
    <div v-for="article in articles" :key="`${article.id}`">
      <ArticleSingle :article="article" />
    </div>
  </div>
  <NotFound v-else text="No Article Found" />
  <div ref="endOfList">&nbsp;</div>
  <LoadingArticleList v-if="hasNextPage" />
</template>
