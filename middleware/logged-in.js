export default defineNuxtRouteMiddleware(async () => {
  const { loggedIn } = useUserSession();

  if (!loggedIn.value) {
    return await navigateTo("/signin");
  }
  // after logging in then redirect to from path
});
