// export const useCart = () => useState("cart");
import { v4 as uuidv4 } from "uuid";

export function useCart() {
  const { $toast, $gtag } = useNuxtApp();

  const cart = useState("cart", () => ({
    shopping_cart_items: [],
    area_id: null,
    user_id: null,
    point: null,
    coupon_code: null,
    payment_type: 1,
    product_price_total: 0,
    couponApplied: false,
    product_price_discounted_total: 0,
  }));

  const handleAddtoCart = async (
    selectedProduct = null,
    selectedVariantId = null,
    areaId = null,
  ) => {
    const cartId = useCookie("cartId");
    const { session } = useUserSession();
    //
    if (!cartId.value) {
      const id = uuidv4();
      cartId.value = id;
      // cart.value.cart_id = cartId.value;
    }
    // let cartItems = cart.value?.shopping_cart_items ?? [];
    let cartItems = JSON.parse(
      JSON.stringify(cart.value?.shopping_cart_items ?? []),
    );

    if (selectedProduct && selectedVariantId) {
      let variantName = getProductVariantName(
        selectedProduct,
        selectedVariantId,
      );

      let product = {
        product_id: selectedProduct.id ?? selectedProduct.product_id,
        product_variant_id: selectedVariantId,
        name: variantName ?? selectedProduct?.name,
        name_bn: selectedProduct?.name_bn,
        price: Number(selectedProduct?.mrp),
        selling_price: Number(selectedProduct?.selling_price),
        weight: selectedProduct?.weight,
        unit: selectedProduct?.unit,
        unit_value: selectedProduct?.unit_value,
        slug: selectedProduct?.slug,
      };

      let thumbnailImages = useFind(
        selectedProduct.product_images_with_variant,
        {
          product_variant_id: selectedVariantId,
        },
      );

      product.thumbnail_img_url =
        thumbnailImages?.thumbnail_url ?? selectedProduct.thumbnail_img_url;

      //check if item already exists in cart
      let itemIndex = cartItems.findIndex((item) => {
        return (
          item.product_id === product.product_id &&
          Number(item.product_variant_id) === Number(selectedVariantId)
        );
      });

      if (itemIndex >= 0) {
        cartItems[itemIndex] = {
          ...cartItems[itemIndex],
          qty: cartItems[itemIndex].qty + 1,
        };
      } else {
        cartItems.push({ ...product, qty: 1 });
      }
    }
    let response;
    try {
      response = await useLiveFetch("/cart/add", {
        method: "POST",
        body: {
          cart_id: cartId.value,
          shopping_cart_items: cartItems,
          area_id: areaId ?? null,
          user_id: session?.value?.user?.id || null,
          payment_type: cart.value.payment_type,
        },
        onResponse: ({ response }) => {
          if (response.status === 200) {
            if (import.meta.client && selectedProduct) {
              $toast.success(response._data.message, { position: "top-left" });

              // Track add_to_cart event in Google Analytics
              if (typeof $gtag === "function") {
                const variantName = getProductVariantName(
                  selectedProduct,
                  selectedVariantId,
                );

                $gtag("add_to_cart", {
                  currency: "BDT",
                  value: parseFloat(selectedProduct.selling_price || 0),
                  items: [
                    {
                      item_id: getProductId(selectedProduct),
                      item_name: variantName || selectedProduct.name,
                      item_category:
                        selectedProduct.categories?.[0]?.name ?? "",
                      item_category2:
                        selectedProduct.categories?.[1]?.name ?? "",
                      item_category3:
                        selectedProduct.categories?.[2]?.name ?? "",
                      item_category4:
                        selectedProduct.categories?.[3]?.name ?? "",
                      item_category5:
                        selectedProduct.categories?.[4]?.name ?? "",
                      item_brand: selectedProduct.brand?.name,
                      item_variant: variantName,
                      price: parseFloat(selectedProduct.selling_price || 0),
                      quantity: 1,
                      custom_stock_status: selectedProduct.stock_status,
                      custom_product_id: getProductId(selectedProduct),
                      custom_variant_id: selectedVariantId,
                    },
                  ],
                });
              }
            }
            cart.value = {
              ...cart.value,
              shopping_cart_items: cartItems,
            };
            cart.value.product_price_discounted_total = cartItems.reduce(
              (sum, item) => {
                return sum + item.selling_price * item.qty;
              },
              0,
            );
          }
        },
        onResponseError: ({ response }) => {
          if (import.meta.client) {
            $toast.error(response._data.message ?? "Something went wrong", {
              position: "top-left",
            });
          }
        },
      });
    } catch (error) {
      // $toast.error("Something went wrong");
    }

    return response;
  };

  const handleRemoveFromCart = async (
    selectedProduct,
    selectedVariantId,
    areaId,
  ) => {
    // let cartItems = cart.value?.shopping_cart_items ?? [];
    let cartItems = JSON.parse(
      JSON.stringify(cart.value?.shopping_cart_items ?? []),
    );

    let selectedProductId = selectedProduct.id ?? selectedProduct.product_id;

    //check if item already exists in cart
    let itemIndex = cartItems.findIndex((item) => {
      return (
        item.product_id === selectedProductId &&
        Number(item.product_variant_id) === Number(selectedVariantId)
      );
    });

    if (itemIndex >= 0) {
      cartItems[itemIndex].qty = cartItems[itemIndex].qty - 1;

      if (cartItems[itemIndex].qty < 1) {
        cartItems.splice(itemIndex, 1);
      }
    }
    const cartId = useCookie("cartId");
    const { session } = useUserSession();
    try {
      // await useLiveFetch("http://192.168.100.12/safwahmart/api/cart/add", {
      await useLiveFetch("/cart/add", {
        method: "POST",
        body: {
          cart_id: cartId.value,
          shopping_cart_items: cartItems,
          area_id: areaId ?? null,
          user_id: session?.value?.user?.id || null,
          payment_type: cart.value.payment_type,
        },
        onResponse: ({ response }) => {
          if (response.status === 200) {
            cart.value = {
              ...cart.value,
              shopping_cart_items: cartItems,
            };
            cart.value.product_price_discounted_total = cartItems.reduce(
              (sum, item) => {
                return sum + item.selling_price * item.qty;
              },
              0,
            );

            // Track remove_from_cart event in Google Analytics
            if (import.meta.client && typeof $gtag === "function") {
              const variantName = getProductVariantName(
                selectedProduct,
                selectedVariantId,
              );

              $gtag("remove_from_cart", {
                currency: "BDT",
                value: parseFloat(selectedProduct.selling_price || 0),
                items: [
                  {
                    item_id: getProductId(selectedProduct),
                    item_name: variantName || selectedProduct.name,
                    item_category: selectedProduct.categories?.[0]?.name ?? "",
                    item_category2: selectedProduct.categories?.[1]?.name ?? "",
                    item_category3: selectedProduct.categories?.[2]?.name ?? "",
                    item_category4: selectedProduct.categories?.[3]?.name ?? "",
                    item_category5: selectedProduct.categories?.[4]?.name ?? "",
                    item_brand: selectedProduct.brand?.name,
                    item_variant: variantName,
                    price: parseFloat(selectedProduct.selling_price || 0),
                    quantity: 1,
                    custom_stock_status: selectedProduct.stock_status,
                    custom_product_id: getProductId(selectedProduct),
                    custom_variant_id: selectedVariantId,
                  },
                ],
              });
            }

            // $toast.success(response._data.message, { position: "top-left" });
            $toast.success("Removed from cart", { position: "top-left" });

            if (cartItems.length === 0) {
              cartId.value = null;
              cart.value.cart_id = null;
            }
          }
        },
        onResponseError: ({ response }) => {
          $toast.error(response._data.message ?? "Something went wrong", {
            position: "top-left",
          });
        },
      });
    } catch (error) {
      $toast.error("Something went wrong");
    }
  };

  const handleDeleteFromCart = async (
    selectedProductId,
    selectedVariantId,
    areaId,
  ) => {
    const cartId = useCookie("cartId");
    const { session } = useUserSession();
    // let cartItems = cart.value?.shopping_cart_items ?? [];
    let cartItems = JSON.parse(
      JSON.stringify(cart.value?.shopping_cart_items ?? []),
    );
    useRemove(
      cartItems,
      (item) =>
        item.product_id === selectedProductId &&
        item.product_variant_id === selectedVariantId,
    );

    try {
      // await useLiveFetch("http://192.168.100.12/safwahmart/api/cart/add", {
      await useLiveFetch("/cart/add", {
        method: "POST",
        body: {
          ...cart.value,
          cart_id: cartId.value,
          payment_type: cart.value.payment_type,
          shopping_cart_items: cartItems,
          area_id: areaId ?? null,
          user_id: session?.value?.user?.id || null,
        },
        onResponse: ({ response }) => {
          if (response.status === 200) {
            // Track remove_from_cart event for complete deletion
            if (import.meta.client && typeof $gtag === "function") {
              // Find the item being deleted to get its details
              const deletedItem = cart.value?.shopping_cart_items?.find(
                (item) =>
                  item.product_id === selectedProductId &&
                  item.product_variant_id === selectedVariantId,
              );

              if (deletedItem) {
                $gtag("remove_from_cart", {
                  currency: "BDT",
                  value:
                    parseFloat(deletedItem.selling_price || 0) *
                    deletedItem.qty,
                  items: [
                    {
                      item_id: getProductId(deletedItem),
                      item_name: deletedItem.name,
                      item_category: "", // Not available in cart item
                      price: parseFloat(deletedItem.selling_price || 0),
                      quantity: deletedItem.qty,
                      custom_product_id: getProductId(deletedItem),
                      custom_variant_id: getProductVariantId(deletedItem),
                    },
                  ],
                });
              }
            }

            // $toast.success(response._data.message, { position: "top-left" });
            $toast.success("Removed from cart", { position: "top-left" });
            cart.value.shopping_cart_items = cartItems;
            cart.value.product_price_discounted_total = cartItems.reduce(
              (sum, item) => {
                return sum + item.selling_price * item.qty;
              },
              0,
            );

            if (cartItems.length === 0) {
              cartId.value = null;
              cart.value.cart_id = null;
            }
          }
        },
        onResponseError: ({ response }) => {
          $toast.error(response._data.message ?? "Something went wrong", {
            position: "top-left",
          });
        },
      });
    } catch (error) {
      $toast.error("Something went wrong");
    }
  };

  const fetchCartOnServer = async (cartId) => {
    if (!cartId) return;
    const { data: cartData } = await useServerFetch("/cart/show", {
      method: "POST",
      body: {
        cart_id: cartId,
      },
    });

    cart.value.shopping_cart_items =
      cartData.value?.data?.shopping_cart_items.map((item) => {
        return {
          product_id: item.id,
          name: item.pivot.variant_name ?? item.name,
          name_bn: item.pivot.variant_name_bn ?? item.name_bn,
          weight: item.weight,
          thumbnail_img_url: item.pivot.variant_image_url,
          product_variant_id: item.pivot.product_variant_id,
          variant_name: item.pivot.variant_name,
          price: item.pivot.price,
          selling_price: item.pivot.selling_price,
          qty: item.pivot.quantity,
          unit: item.unit,
          unit_value: item.unit_value,
          slug: item.slug,
        };
      });

    // cart.value.cart_id = cartData.value?.data?.cart_id;
    cart.value.product_price_total = cartData.value?.data?.product_price_total;
    cart.value.product_price_discounted_total =
      (cartData.value?.data?.product_price_total ?? 0) -
      (cartData.value?.data?.discount_amount ?? 0);
    cart.value.user_id = cartData.value?.data?.user_id;
    cart.value.expiry_ts = cartData.value?.data?.expiry_ts;
    cart.value.area_id = cartData.value?.data?.area_id;
    cart.value.coupon_code = cartData.value?.data?.coupon_code;
    cart.value.payment_type = cartData.value?.data?.payment_type;
    cart.value.point = cartData.value?.data?.point;
    cart.value.product_weight = cartData.value?.data?.product_weight;
    cart.value.vat_amount = cartData.value?.data?.vat_amount;
    cart.value.delivery_status = cartData.value?.data?.delivery_status;
    cart.value.delivery_charge = cartData.value?.data?.delivery_charge;
    cart.value.delivery_charge_discount =
      cartData.value?.data?.delivery_charge_discount;
    cart.value.discount_amount = cartData.value?.data?.discount_amount;
    cart.value.coupon_discount_amount =
      cartData.value?.data?.coupon_discount_amount;
    cart.value.point_discount_amount =
      cartData.value?.data?.point_discount_amount;
    cart.value.charge = cartData.value?.data?.charge;
    cart.value.cod_charge = cartData.value?.data?.cod_charge;
    cart.value.online_charge = cartData.value?.data?.online_charge;
    cart.value.grand_total = cartData.value?.data?.grand_total;

    if (cart.value.coupon_code || cart.value?.coupon_code?.length) {
      cart.value.couponApplied = true;
    }
  };

  const fetchCartFromClient = async (cartId) => {
    if (!cartId) return;
    const cartData = await useLiveFetch("/cart/show", {
      method: "POST",
      body: {
        cart_id: cartId,
      },
    });

    cart.value.shopping_cart_items = cartData?.data?.shopping_cart_items.map(
      (item) => {
        return {
          product_id: item.id,
          name: item.pivot.variant_name ?? item.name,
          name_bn: item.pivot.variant_name_bn ?? item.name_bn,
          weight: item.weight,
          thumbnail_img_url: item.pivot.variant_image_url,
          product_variant_id: item.pivot.product_variant_id,
          variant_name: item.pivot.variant_name,
          price: item.pivot.price,
          selling_price: item.pivot.selling_price,
          qty: item.pivot.quantity,
          unit: item.unit,
          unit_value: item.unit_value,
          slug: item.slug,
        };
      },
    );

    // cart.value.cart_id = cartData.value?.data?.cart_id;
    cart.value.product_price_total = cartData?.data?.product_price_total;
    cart.value.product_price_discounted_total =
      (cartData?.data?.product_price_total ?? 0) -
      (cartData?.data?.discount_amount ?? 0);
    cart.value.user_id = cartData?.data?.user_id;
    cart.value.expiry_ts = cartData?.data?.expiry_ts;
    cart.value.area_id = cartData?.data?.area_id;
    cart.value.coupon_code = cartData?.data?.coupon_code;
    cart.value.payment_type = cartData?.data?.payment_type;
    cart.value.point = cartData?.data?.point;
    cart.value.product_weight = cartData?.data?.product_weight;
    cart.value.vat_amount = cartData?.data?.vat_amount;
    cart.value.delivery_status = cartData?.data?.delivery_status;
    cart.value.delivery_charge = cartData?.data?.delivery_charge;
    cart.value.delivery_charge_discount =
      cartData?.data?.delivery_charge_discount;
    cart.value.discount_amount = cartData?.data?.discount_amount;
    cart.value.coupon_discount_amount = cartData?.data?.coupon_discount_amount;
    cart.value.point_discount_amount = cartData?.data?.point_discount_amount;
    cart.value.charge = cartData?.data?.charge;
    cart.value.cod_charge = cartData?.data?.cod_charge;
    cart.value.online_charge = cartData?.data?.online_charge;
    cart.value.grand_total = cartData?.data?.grand_total;
  };

  const updatePaymentMethod = async (cartId, paymentMethod) => {
    try {
      await useLiveFetch("/cart/update-payment-method", {
        method: "POST",
        body: {
          cart_id: cartId,
          payment_method: paymentMethod,
        },
        onResponse: ({ response }) => {
          if (response.status === 200) {
            cart.value.payment_type = paymentMethod;
            $toast.success(response._data.message, { position: "top-left" });
          }
        },
        onResponseError: ({ response }) => {
          $toast.error(response._data.message ?? "Something went wrong", {
            position: "top-left",
          });
        },
      });
    } catch (error) {}
  };

  const handleApplyCoupon = async (cartId, couponCode) => {
    const { session } = useUserSession();
    let result;
    try {
      await useLiveFetch("/coupon/apply", {
        headers: {
          Authorization: `Bearer ${session.value.token}`,
        },
        method: "POST",
        body: {
          cart_id: cartId,
          coupon_code: couponCode,
          user_id: session.value.user.id,
        },
        onResponse: ({ response }) => {
          if (response.status === 200) {
            if (import.meta.client) {
              $toast.success(response._data.message, { position: "top-left" });
            }
            cart.value.coupon_code = couponCode;
          }
          result = response;
        },
        onResponseError: ({ response }) => {
          if (import.meta.client) {
            $toast.error(response._data.message ?? "Something went wrong", {
              position: "top-left",
            });
          }
          cart.value.coupon_code = null;
          result = response;
        },
      });
    } catch (error) {}
    return result;
  };

  const handleRedeemPoint = async (cartId, point) => {
    const { session } = useUserSession();
    let result;
    try {
      await useLiveFetch("/point/apply", {
        headers: {
          Authorization: `Bearer ${session.value.token}`,
        },
        method: "POST",
        body: {
          cart_id: cartId,
          point: Number(point),
          user_id: session.value.user.id,
        },
        onResponse: ({ response }) => {
          if (response.status === 200) {
            if (import.meta.client) {
              $toast.success(response._data.message, { position: "top-left" });
            }
            cart.value.point = point;
          }
          result = response;
        },
        onResponseError: ({ response }) => {
          if (import.meta.client) {
            $toast.error(response._data.message ?? "Something went wrong", {
              position: "top-left",
            });
          }
          cart.value.point = null;
          result = response;
        },
      });
    } catch (error) {}
    return result;
  };

  const resetCart = () => {
    cart.value = {
      shopping_cart_items: [],
      area_id: null,
      user_id: null,
      point: null,
      coupon_code: null,
      payment_type: 1,
      product_price_total: 0,
      couponApplied: false,
      product_price_discounted_total: 0,
    };
  };

  const trackViewCart = () => {
    if (
      import.meta.client &&
      typeof $gtag === "function" &&
      cart.value?.shopping_cart_items?.length
    ) {
      $gtag("view_cart", {
        currency: "BDT",
        value: parseFloat(cart.value.product_price_discounted_total || 0),
        items: cart.value.shopping_cart_items.map((item) => ({
          item_id: getProductId(item),
          item_name: item.name,
          price: parseFloat(item.selling_price || 0),
          quantity: item.qty,
          custom_product_id: getProductId(item),
          custom_variant_id: getProductVariantId(item),
        })),
      });
    }
  };

  return {
    cart,
    handleAddtoCart,
    handleRemoveFromCart,
    handleDeleteFromCart,
    fetchCartOnServer,
    fetchCartFromClient,
    updatePaymentMethod,
    handleApplyCoupon,
    handleRedeemPoint,
    resetCart,
    trackViewCart,
  };
}
