export default oauthGoogleEventHandler({
  config: {
    authorizationParams: {
      access_type: "offline",
    },
  },
  async onSuccess(event, { user }) {
    // const enableProxy =
    //   process.env.NUXT_PUBLIC_ENABLE_PROXY === true ||
    //   process.env.NUXT_PUBLIC_ENABLE_PROXY === "true";

    const config = useRuntimeConfig();
    const enableProxy =
      config.public.enableProxy === true ||
      config.public.enableProxy === "true";

    await $fetch("/verify-oauth", {
      baseURL: enableProxy ? "/api/admin" : config.public.apiUrl,
      method: "POST",
      body: {
        name: user?.name,
        user_id: user?.sub,
        email: user?.email,
        platform: "google",
      },
      onResponse: async ({ response }) => {
        let message = response._data?.message ?? response.status.toString();
        let status = response.status;
        if (response.status === 200) {
          const { token, user } = response._data?.data ?? {};
          //
          await setUserSession(event, {
            user,
            token,
            loggedInAt: Date.now(),
          });
        }
        return {
          statusCode: status,
          message: message,
        };
      },
    });
    return sendRedirect(event, "/");
  },
  onError(event, error) {
    console.error("Google OAuth error:", error);
    return sendRedirect(event, "/signin");
  },
});

// TODO: On cancel redirect to signin
