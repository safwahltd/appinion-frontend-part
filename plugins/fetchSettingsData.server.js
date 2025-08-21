// making sure that this api is called first before the page is rendered
export default defineNuxtPlugin(async () => {
  const { data: websiteConfigs, error } =
    await useServerFetch("/website-configs");
  const settings = useSettings();
  settings.value = websiteConfigs.value?.data;

  if (error.value) {
    console.error("Failed to fetch initial data:", error.value);
    return;
  }
});
