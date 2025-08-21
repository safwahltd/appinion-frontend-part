export const useWishlist = () => {
  const { loggedIn, session } = useUserSession();
  const { $toast } = useNuxtApp();

  const wishlist = useState("wishlist", () => []);

  const fetchWishlist = async () => {
    if (!loggedIn.value) {
      return;
    } else {
      try {
        await useServerFetch("/my-product-wishlist", {
          headers: {
            Authorization: `Bearer ${session.value.token}`,
          },
          onResponse({ response }) {
            if (response.status === 200) {
              wishlist.value = response._data.data;
            }
          },
        });
      } catch (error) {}
    }
  };

  const fetchWishlistClient = async () => {
    if (!loggedIn.value) {
      return;
    } else {
      try {
        await useLiveFetch("/my-product-wishlist", {
          headers: {
            Authorization: `Bearer ${session.value.token}`,
          },
          onResponse({ response }) {
            if (response.status === 200) {
              wishlist.value = response._data.data;
            }
          },
        });
      } catch (error) {}
    }
  };

  const wishlistProduct = async (productId) => {
    if (!loggedIn.value) {
      $toast.info("Please login to wishlist product");
    } else {
      try {
        await useLiveFetch("/product-wishlist-add", {
          headers: {
            Authorization: `Bearer ${session.value.token}`,
          },
          method: "POST",
          body: { product_id: productId },
          onResponse({ response }) {
            if (response.status === 200) {
              $toast.success(response._data.message);
            } else {
              $toast.error(response._data.message);
            }
          },
        });
      } catch (error) {}
    }
  };

  const unWishlistProduct = async (productId) => {
    if (!loggedIn.value) {
      $toast("Please login to unwishlist product");
    } else {
      try {
        await useLiveFetch("/product-wishlist-remove", {
          headers: {
            Authorization: `Bearer ${session.value.token}`,
          },
          method: "POST",
          body: { product_id: productId },
          onResponse({ response }) {
            if (response.status === 200) {
              $toast.success(response._data.message);
            } else {
              $toast.error(response._data.message);
            }
          },
        });
      } catch (error) {}
    }
  };

  return {
    wishlist,
    fetchWishlist,
    fetchWishlistClient,
    wishlistProduct,
    unWishlistProduct,
  };
};
