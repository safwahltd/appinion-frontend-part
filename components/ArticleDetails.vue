<script setup>
const { slug } = useRoute().params;
const { data } = await useServerFetch(`/articles/${slug}`);
const { data: relatedArticlesData } = await useServerFetch(
  `/articles/${slug}/related-articles`,
);
const article = computed(() => data.value?.data ?? null);
const articleTags = computed(() => article.value?.tags?.split(", ") ?? []);
const translate = useTranslateField();

const { productShortcode } = useRuntimeConfig().public;
const contentArray = computed(() => {
  const description = translate(
    article.value?.description,
    article.value?.description_bn,
  );
  if (!description) return [];
  const parts = description.split(`<p>${productShortcode}</p>`);
  return description.includes(productShortcode)
    ? [parts[0], productShortcode, parts[1]]
    : parts;
});

const relatedArticles = computed(() => relatedArticlesData.value?.data ?? []);

const settings = useSettings();
useSeoMeta({
  title: article?.value?.meta_title ?? article?.value?.heading,
  description:
    article?.value?.meta_desc ??
    settings?.value?.seo_settings?.meta_description,
  ogDescription:
    article?.value?.meta_desc ??
    settings?.value?.seo_settings?.meta_description,
  keywords:
    article?.value?.meta_tag ?? settings?.value?.seo_settings?.meta_keyword,
  "og:image:width": "1200",
  "og:image:height": "630",
  ogImage: article?.value?.image_url,
  "og:image:alt": article?.value?.meta_title ?? article?.value?.heading,
});
</script>
<template>
  <section
    v-if="article"
    class="container mb-[5rem] grid grid-cols-1 gap-6 lg:grid-cols-3"
  >
    <div class="overflow-hidden rounded-2xl lg:col-span-2">
      <ImageComponent
        :src="article?.image_url"
        :alt="article?.heading"
        class-name="w-full aspect-[872/400]"
      />
      <div class="bg-white sm:p-5 md:p-10">
        <div class="mb-4 flex">
          <h1 class="text-3xl font-semibold text-primary">
            {{ translate(article?.heading, article?.heading_bn) }}
          </h1>
          <!-- <NuxtIcon name="visibility" class="me-2 ms-auto text-24" />
          <div>416</div> -->
        </div>
        <div v-for="(item, index) in contentArray" :key="`${index}`">
          <ProductBanner
            v-if="item?.length && item === productShortcode"
            class="my-8"
            :navigation="true"
            :breakpoints="{
              0: {
                slidesPerView: 2,
                spaceBetween: '16',
              },
              640: {
                slidesPerView: `auto`,
                spaceBetween: '0',
              },
            }"
            :product-class="`min-h-[29rem] sm:min-h-[28.5rem] sm:w-[12rem] md:min-h-[26rem] xl:min-h-[24rem]`"
            :products="article?.products"
            product-size="sm"
          />
          <!-- eslint-disable-next-line vue/no-v-html -->
          <div v-else class="rich-text" v-html="item" />
        </div>
        <!-- TODO: check these share links on live site -->
        <div class="flex gap-2 text-primary">
          Share:
          <SocialShare
            v-for="network in ['facebook', 'twitter', 'linkedin', 'email']"
            :key="network"
            :network="network"
            :styled="false"
            :label="false"
            class="rounded-none p-4"
            :title="article?.heading"
            :hashtags="article?.tags"
          >
            <template #icon>
              <NuxtIcon :name="`${network}`" class="text-24" />
            </template>
          </SocialShare>
        </div>
      </div>
    </div>
    <div
      v-if="relatedArticles?.length"
      class="overflow-hidden rounded-2xl lg:col-span-1"
    >
      <!-- <ImageComponent
        :src="``"
        :alt="``"
        className="w-full h-[18.75rem] mb-6 rounded-2xl"
      /> -->
      <div class="mb-6 overflow-hidden rounded-2xl bg-white">
        <div
          class="bg-primary p-4 text-center text-lg font-semibold text-white"
        >
          Related Articles
        </div>
        <div class="p-6">
          <div
            v-for="relatedArticle in relatedArticles"
            :key="`${relatedArticle.id}`"
            class="mb-6 overflow-hidden rounded-2xl border border-stroke text-start"
          >
            <NuxtLink :to="`/articles/${relatedArticle?.slug}`">
              <nuxt-img
                :src="relatedArticle?.image_url"
                class-name="w-full"
                :alt="relatedArticle?.heading"
                fit="fill"
              />
            </NuxtLink>
            <div class="p-6">
              <h4 class="mb-3 text-lg font-semibold">
                {{
                  translate(relatedArticle?.heading, relatedArticle?.heading_bn)
                }}
              </h4>
              <!-- eslint-disable vue/no-v-html -->
              <div
                class="max-lines-3"
                v-html="
                  translate(
                    relatedArticle?.short_desc,
                    relatedArticle?.short_desc_bn,
                  )
                "
              />
            </div>
          </div>
          <div
            v-if="articleTags?.length"
            class="mb-4 flex flex-wrap items-center gap-2 sm:flex-row sm:items-center"
          >
            <span> Tags: </span>
            <NuxtLink
              v-for="(tag, index) in articleTags"
              :key="`${index}`"
              :to="`/articles?tags=${tag}`"
              class="rounded-full bg-[#f4f4f4] px-4 py-2"
            >
              {{ tag }}
            </NuxtLink>
          </div>
        </div>
      </div>
      <!-- <div class="overflow-hidden rounded-2xl bg-white">
        <div
          class="bg-primary p-4 text-center text-lg font-semibold text-white"
        >
          View Our Facebook Post
        </div>
        <div class="p-6">
          <ImageComponent
            :src="``"
            :alt="``"
            className="w-full h-[38rem] rounded-2xl"
          />
        </div>
      </div> -->
    </div>
  </section>
</template>
