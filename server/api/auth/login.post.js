export default eventHandler(async (event) => {
  const { phone, otp, type } = await readBody(event);
  let message;
  let status;

  const config = useRuntimeConfig();
  const enableProxy =
    config.public.enableProxy === true || config.public.enableProxy === "true";

  await $fetch("/verify-otp", {
    baseURL: enableProxy ? "/api/admin" : config.public.apiUrl,
    method: "POST",
    body: {
      phone,
      otp,
      type,
    },
    onResponse: async ({ response }) => {
      message = response._data?.message ?? response.status.toString();
      status = response.status;
      if (response.status === 200) {
        const { token, user } = response._data?.data ?? {};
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
