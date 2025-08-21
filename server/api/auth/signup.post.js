export default eventHandler(async (event) => {
  const { phone, otp, type, name } = await readBody(event);
  let message;
  let status;

  // const enableProxy =
  //   process.env.NUXT_PUBLIC_ENABLE_PROXY === true ||
  //   process.env.NUXT_PUBLIC_ENABLE_PROXY === "true";

  const config = useRuntimeConfig();
  const enableProxy =
    config.public.enableProxy === true || config.public.enableProxy === "true";

  await $fetch("/verify-otp", {
    baseURL: enableProxy ? "/api/admin" : config.public.apiUrl,
    method: "POST",
    body: {
      name,
      phone,
      otp,
      type,
    },
    onResponse: async ({ response }) => {
      message = response._data?.message ?? response.status.toString();
      status = response.status;
      if (response.status === 200) {
        const { token, user } = response._data?.data ?? {};
        //
        await setUserSession(event, {
          user,
          token,
          loggedInAt: Date.now(),
        });
      }
    },
  });

  return {
    statusCode: status,
    message: message,
  };
});
