export const useServerFetch = (request, opts = {}) => {
  const config = useRuntimeConfig();
  const enableProxy =
    config.public.enableProxy === true || config.public.enableProxy === "true";
  opts.headers = { Accept: "application/json", ...opts.headers };

  // Only use in top level setup function
  return useFetch(request, {
    baseURL: enableProxy ? "/api/admin" : config.public.apiUrl,
    ...opts,
    // onRequest({ request, options }) {},
    // onRequestError({ request, options, error }) {},
    // onResponse({ request, response, options }) {},
    // onResponseError({ request, response, options }) {},
  });
};
