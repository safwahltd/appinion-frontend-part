export default defineSitemapEventHandler(async () => {
  const config = useRuntimeConfig();
  const enableProxy =
    config.public.enableProxy === true || config.public.enableProxy === "true";

  const products = await $fetch("/products", {
    baseURL: enableProxy ? "/api/admin" : config.public.apiUrl,
    method: "GET",
    query: {
      per_page: null,
    },
  });

  const articles = await $fetch("/articles", {
    baseURL: enableProxy ? "/api/admin" : config.public.apiUrl,
    method: "GET",
    query: {
      limit: null,
    },
  });

  const productUrls = products.data.products.data.map((product) => ({
    loc: `/products/${product.slug}`,
  }));

  const articleUrls = articles.data.data.map((article) => ({
    loc: `/articles/${article.slug}`,
  }));

  return [...productUrls, ...articleUrls];
});
