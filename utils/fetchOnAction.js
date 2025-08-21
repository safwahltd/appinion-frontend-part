export const fetchOnAction = (request, opts = {}) => {
  const config = useRuntimeConfig();
  const enableProxy =
    config.public.enableProxy === true || config.public.enableProxy === "true";
  opts.headers = { Accept: "application/json", ...opts.headers };

  // use when user interacs
  return $fetch(request, {
    baseURL: enableProxy ? "/api/admin" : config.public.apiUrl,
    ...opts,

    // onRequest({ request, options }) {},
    // onRequestError({ request, options, error }) {},
    // onResponse({ request, response, options }) {},
    // onResponseError({ request, response, options }) {},
  });
};
