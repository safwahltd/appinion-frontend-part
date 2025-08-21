<script setup>
const { article } = defineProps({
  article: {
    type: Object,
    default: null,
  },
});
const translate = useTranslateField();

const getArticleDesc = (desc, desc_bn) => {
  return translate(desc, desc_bn);
};
</script>
<template>
  <div
    class="min-h-[17rem] overflow-hidden rounded-2xl border border-stroke text-start sm:min-h-[25rem]"
  >
    <NuxtLink :to="`/articles/${article?.slug}`">
      <nuxt-img
        :src="article?.image_url"
        class-name="w-full"
        :alt="article?.heading"
        fit="fill"
      />
    </NuxtLink>
    <div class="p-3 sm:p-6">
      <h3 class="text-md max-lines-3 mb-1 font-semibold sm:mb-3 sm:text-lg">
        <NuxtLink :to="`/articles/${article?.slug}`">
          {{ translate(article?.heading, article?.heading_bn) }}
        </NuxtLink>
      </h3>
      <!-- eslint-disable vue/no-v-html -->
      <div
        class="max-lines-4 text-sm sm:text-base"
        v-html="getArticleDesc(article?.short_desc, article?.short_desc_bn)"
      />
    </div>
  </div>
</template>
