export const requestProduct = async (productId, productVariantId = null) => {
  const { loggedIn, session } = useUserSession();
  const { $toast } = useNuxtApp();

  if (!loggedIn.value) {
    $toast.info("Please login to request");
  } else {
    try {
      await useLiveFetch("/product-requests", {
        headers: {
          Authorization: `Bearer ${session.value.token}`,
        },
        method: "POST",
        body: {
          product_id: productId,
          product_variant_id: productVariantId,
        },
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
