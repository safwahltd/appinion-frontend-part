const config = useRuntimeConfig();

export default defineEventHandler(async (event) => {
  // ... Do whatever you want here

  const targetUrl = event.path.replace("/api/admin", config.public.apiUrl);

  // return targetUrl;

  return proxyRequest(event, targetUrl);
});
