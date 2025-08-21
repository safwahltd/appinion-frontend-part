export const useUser = () => {
  const { loggedIn, session } = useUserSession();

  const profile = useState("profile", () => ({}));
  const pointRate = useState("pointRate", () => 0);
  const availablePoint = useState("availablePoint", () => 0);
  const pointAmount = useState("pointAmount", () => 0);

  const getProfile = async () => {
    if (!loggedIn.value) {
      return;
    }
    await useLiveFetch("/profile", {
      headers: {
        Authorization: `Bearer ${session.value.token}`,
      },
      onResponse: ({ response }) => {
        if (response.status === 200) {
          profile.value = response._data.data.user_profile;
          pointRate.value = response._data.data.point_rate;
          availablePoint.value = response._data.data.available_point;
          pointAmount.value = response._data.data.point_amount;
        }
      },
    });
  };

  return { profile, getProfile, pointRate, availablePoint, pointAmount };
};
