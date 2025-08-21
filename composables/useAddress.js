export const useAddress = () => {
  const { loggedIn, session } = useUserSession();
  const { $toast } = useNuxtApp();

  const address = useState("addressList", () => ({
    savedAddressList: [],
    districtList: [],
    areaList: [],
  }));

  const getDistrictList = async () => {
    try {
      await useLiveFetch("/district-list", {
        onResponse: ({ response }) => {
          if (response.status === 200) {
            address.value.districtList = response._data.data;
          }
        },
      });
    } catch (error) {}
  };

  const getAreaList = async (districtId) => {
    if (!districtId || districtId === "") return;
    try {
      await useLiveFetch(`/areas/by-district/${districtId}`, {
        onResponse: ({ response }) => {
          if (response.status === 200) {
            address.value.areaList = response._data.data;
          }
        },
      });
    } catch (error) {}
  };

  const getSavedAddressList = async () => {
    if (!loggedIn.value) {
      return;
    }
    try {
      await useLiveFetch("/my-address", {
        headers: {
          Authorization: `Bearer ${session.value.token}`,
        },
        onResponse: ({ response }) => {
          if (response.status === 200) {
            address.value.savedAddressList = response._data.data;
          }
        },
      });
    } catch (error) {}
  };

  const handleSaveAddress = async (payload) => {
    if (!loggedIn.value) {
      $toast.info("Please login to save address");
    }
    try {
      await useLiveFetch("/add-address", {
        headers: {
          Authorization: `Bearer ${session.value.token}`,
        },
        method: "POST",
        body: {
          ...payload,
        },
        onResponse: ({ response }) => {
          if (response.status === 200) {
            $toast.success(response._data.message);
          } else {
            $toast.error(response._data.message);
          }
        },
      });
    } catch (error) {}
  };

  const handleUpdateAddress = async (payload, addressId) => {
    if (!loggedIn.value) {
      $toast.info("Please login to save address");
    }
    try {
      await useLiveFetch(`/update-address/${addressId}`, {
        headers: {
          Authorization: `Bearer ${session.value.token}`,
        },
        method: "POST",
        body: {
          ...payload,
        },
        onResponse: ({ response }) => {
          if (response.status === 200) {
            $toast.success(response._data.message);
          } else {
            $toast.error(response._data.message);
          }
        },
      });
    } catch (error) {}
  };

  const handleDeleteAddress = async (addressId) => {
    if (!loggedIn.value) {
      $toast.info("Please login to delete address");
    }
    try {
      await useLiveFetch(`/my-address/${addressId}`, {
        headers: {
          Authorization: `Bearer ${session.value.token}`,
        },
        method: "DELETE",
        onResponse: ({ response }) => {
          if (response.status === 200) {
            $toast.success(response._data.message);
          } else {
            $toast.error(response._data.message);
          }
        },
      });
    } catch (error) {}
  };

  return {
    address,
    getDistrictList,
    getAreaList,
    getSavedAddressList,
    handleSaveAddress,
    handleUpdateAddress,
    handleDeleteAddress,
  };
};
