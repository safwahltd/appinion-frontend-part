<script setup>
import VueMultiselect from "vue-multiselect";
import "vue-multiselect/dist/vue-multiselect.css";

const addAddressPopup = ref(null);
const isAlterAddress = ref(false);

const { loggedIn, session } = useUserSession();
// const confirm = ref(null);
const otpForm = ref(null);

const handleShouldConfirmOrder = async () => {
  if (loggedIn.value) {
    // confirm.value.modal.showModal();
    await handleConfirmOrder();
  } else {
    const orderAddress = await validateAddressForm();
    if (orderAddress) {
      otpForm.value.modal.showModal();
    }
  }
};
const addressForm = ref(null);
const alterAddressForm = ref(null);
const acceptTnc = ref(false);

const translate = useTranslateField();
const { $toast, $gtag } = useNuxtApp();
const { profile, getProfile, availablePoint, pointAmount } = useUser();
const { address, getDistrictList, getAreaList, getSavedAddressList } =
  useAddress();
const {
  cart,
  handleAddtoCart,
  handleRemoveFromCart,
  handleDeleteFromCart,
  fetchCartOnServer,
  fetchCartFromClient,
  handleApplyCoupon,
  handleRedeemPoint,
  trackViewCart,
} = useCart();

await getProfile();
await getDistrictList();
await getSavedAddressList();

const selectedAddressId = ref(address.value?.savedAddressList[0]?.id ?? null);
// const selectedDistrictId = ref(
//   address.value?.savedAddressList[0]?.district?.id ?? null,
// );
const selectedDistrict = ref(
  address.value?.savedAddressList[0]?.district ?? null,
);
await getAreaList(selectedDistrict.value?.id);
const selectedArea = ref(address.value?.savedAddressList[0]?.area ?? null);
const selectedAreaId = ref(
  address.value?.savedAddressList[0]?.area?.id ?? null,
);
const selectedAddressText = ref(
  address.value?.savedAddressList?.length
    ? address.value?.savedAddressList[0].address
    : null,
);
const selectedContactPersonName = ref(
  address.value?.savedAddressList?.length
    ? address.value?.savedAddressList[0].contact_person_name
    : null,
);
const selectedContactPersonNumber = ref(
  address.value?.savedAddressList?.length
    ? address.value?.savedAddressList[0].contact_person_number
    : null,
);
const selectedContactPersonZipCode = ref(
  address.value?.savedAddressList?.length
    ? address.value?.savedAddressList[0].zip_code
    : null,
);
const cartId = useCookie("cartId");
// NOTE: Need double fetch for cart on page reload
await fetchCartOnServer(cartId.value);
try {
  await handleAddtoCart(null, null, selectedArea.value?.id);
  await fetchCartOnServer(cartId.value);
  if (
    !cart.value?.shopping_cart_items ||
    !cart.value?.shopping_cart_items?.length
  ) {
    cartId.value = null;
  }
} catch (error) {}

const trackBeginCheckout = () => {
  if (typeof $gtag === "function" && cart.value?.shopping_cart_items?.length) {
    // Prepare items for GA4 tracking
    const items = cart.value.shopping_cart_items.map((item) => ({
      item_id: getProductId(item),
      item_name: item.name,
      item_category: item.categories?.[0]?.name ?? "",
      item_category2: item.categories?.[1]?.name ?? "",
      item_category3: item.categories?.[2]?.name ?? "",
      item_category4: item.categories?.[3]?.name ?? "",
      item_category5: item.categories?.[4]?.name ?? "",
      item_brand: item.brand?.name ?? "",
      item_variant: item.variant_name || item.variant?.name || "",
      price: parseFloat(item.selling_price || 0),
      quantity: parseInt(item.qty || 0),
      custom_product_id: getProductId(item),
      custom_variant_id: getProductVariantId(item),
    }));

    $gtag("begin_checkout", {
      currency: "BDT",
      value: parseFloat(cart.value.grand_total || 0),
      items: items,
    });
  }
};

const trackPurchase = (orderSerialID, orderAmount) => {
  if (typeof $gtag === "function" && cart.value?.shopping_cart_items?.length) {
    // Prepare items for GA4 tracking
    const items = cart.value.shopping_cart_items.map((item) => ({
      item_id: getProductId(item),
      item_name: item.name,
      item_category: item.categories?.[0]?.name ?? "",
      item_category2: item.categories?.[1]?.name ?? "",
      item_category3: item.categories?.[2]?.name ?? "",
      item_category4: item.categories?.[3]?.name ?? "",
      item_category5: item.categories?.[4]?.name ?? "",
      item_brand: item.brand?.name ?? "",
      item_variant: item.variant_name || item.variant?.name || "",
      price: parseFloat(item.selling_price || 0),
      quantity: parseInt(item.qty || 0),
      custom_product_id: getProductId(item),
      custom_variant_id: getProductVariantId(item),
    }));

    $gtag("purchase", {
      transaction_id: orderSerialID,
      currency: "BDT",
      value: parseFloat(orderAmount || 0),
      shipping: parseFloat(cart.value.delivery_charge || 0),
      tax: parseFloat(cart.value.vat_amount || 0),
      coupon: cart.value.coupon_code || "",
      items: items,
    });
  }
};

// Track view_cart when checkout page is loaded with cart items
onMounted(() => {
  if (cart.value?.shopping_cart_items?.length) {
    trackViewCart();
    trackBeginCheckout();
  }
});

watch(
  selectedDistrict,
  async (newValue) => {
    await getAreaList(newValue.id);
    selectedArea.value = address.value.areaList.find(
      (area) => area.id === selectedAreaId.value,
    );
  },
  { deep: true },
);
// const handleChangeDistrict = async () => {
//   await getAreaList(selectedDistrictId.value);
//   selectedAreaId.value = null;
// };
// const selectedAreaId = ref(null);

watch(selectedAddressId, (newValue) => {
  const newAddress = address.value.savedAddressList.find(
    (address) => address?.id === newValue,
  );
  // console.log(newAddress);
  selectedDistrict.value = address.value.districtList.find(
    (district) => district.id === newAddress.district.id,
  );
  selectedAreaId.value = newAddress.area.id;
  selectedAddressText.value = newAddress.address;
  selectedContactPersonName.value = newAddress.contact_person_name;
  selectedContactPersonNumber.value = newAddress.contact_person_number;
  selectedContactPersonZipCode.value = newAddress.zip_code;
});

watch(
  selectedArea,
  async (newValue) => {
    await handleAddtoCart(null, null, newValue?.id);
    await fetchCartFromClient(cartId.value);
  },
  { immediate: false, deep: true },
);

// session?.value?.user?.userid

watch(
  profile,
  async (newProfile) => {
    if (newProfile?.customer_address?.length) {
      await getAreaList(newProfile?.customer_address[0].district_id);
      // selectedDistrictId.value = newProfile?.customer_address[0].district_id;
      selectedDistrict.value = address.value.districtList.find(
        (district) =>
          district?.id === newProfile?.customer_address[0].district_id,
      );
    }
  },
  { immediate: true },
);

watch(selectedContactPersonNumber, (newValue) => {
  otpForm.value.phone = newValue;
});

const { t } = useI18n();
const validateAddressForm = async () => {
  let orderAddress = null;
  if (isAlterAddress.value) {
    const { valid: isAlterAddressFormValid } =
      await alterAddressForm.value.validate();
    if (isAlterAddressFormValid) {
      orderAddress = alterAddressForm.value.getValues();
      return orderAddress;
    } else {
      $toast.error(t("Please fill up the address form"));
      scrollToTop();
      return false;
    }
  } else {
    const { valid: isAddressFormValid } = await addressForm.value.validate();
    if (isAddressFormValid) {
      orderAddress = addressForm.value.getValues();
      return orderAddress;
    } else {
      $toast.error(t("Please fill up the address form"));
      scrollToTop();
      return false;
    }
  }
};

const handleConfirmOrder = async () => {
  const orderAddress = await validateAddressForm();
  if (!orderAddress) return;

  let orderCreateBody = {
    cart_id: cartId.value,
    customer_id: profile.value?.id ?? null, // nullable
    customer_name: orderAddress?.name,
    delivery_address: orderAddress?.address,
    customer_phone_no: orderAddress?.phone,
    zip_code: orderAddress?.zipCode ?? null,
    district_id: orderAddress?.district.id,
    area_id: orderAddress?.area.id ?? null,
    promo_code: cart.value.coupon_code ?? null, //nullable
    order_type: "web", //facebook, whatsapp, phone, web, other
    payment_status: "unpaid",
    payment_method: paymentType.value === 2 ? "online" : "cod", //cash, card , mfs, cod
    // payment_gateway_data: "gateway_data_here", //nullable
    paid_amount: 0.0, //nullable
    delivery_partner_id: null, //nullable
    printing_type: "normal", //noraml/pos
    created_by: profile.value?.id ?? null, //user id
    customer_address_id: selectedAddressId.value,
    delivery_note: orderAddress?.note,
  };

  if (!loggedIn.value) {
    const { phone, otp } = otpForm.value.otpForm.getValues();
    orderCreateBody = {
      ...orderCreateBody,
      phone: phone,
      otp: otp,
    };
  }

  try {
    await useLiveFetch("/orders/create", {
      headers: {
        Authorization: `Bearer ${session.value.token}`,
      },
      method: "POST",
      body: { ...orderCreateBody },
      onResponse: async ({ response }) => {
        const orderSerialID = response._data.data?.serial_no;
        const orderAmount = response._data.data?.grand_total_amount;
        if (response.status === 200) {
          $toast.success(response._data.message);

          // Track purchase event for successful order
          trackPurchase(orderSerialID, orderAmount);

          // reset cart
          cartId.value = null;
          cart.value = {};

          if (paymentType.value === 2) {
            initOnlinePayment({ orderSerialID, orderAmount });
          } else {
            await navigateTo({
              path: "/order-online-payment",
              query: { status: "success", order_id: orderSerialID },
            });
          }
        } else {
          // $toast.error(response._data.message);
          await navigateTo({
            path: "/order-online-payment",
            query: {
              status: "failed",
              order_id: orderSerialID,
              message: response._data.message,
            },
          });
        }
      },
    });
  } catch (error) {}
};

const initOnlinePayment = async (order) => {
  try {
    const apiResponse = await useLiveFetch(`/sslcom`, {
      baseURL: "/api",
      method: "POST",
      body: {
        orderSerialID: order.orderSerialID,
        orderAmount: order.orderAmount,
      },
    });

    if (apiResponse.status === "SUCCESS") {
      const GatewayPageURL = apiResponse.GatewayPageURL;
      await navigateTo(GatewayPageURL, { external: true });
    } else {
      // const failedreason = apiResponse.failedreason || 'Online payment failed. Try again later'
      const failedreason = "Online payment failed. Try again later";

      throw {
        status: "failed",
        message: failedreason,
      };
    }
  } catch (error) {
    await navigateTo({
      path: "/order-online-payment",
      query: {
        status: "failed",
        message: error.message || "Something went wrong",
        order_id: order.serial_id,
      },
    });
  }
};

const totalItems = computed(() => cart.value?.shopping_cart_items?.length);
const paymentType = ref(cart.value?.payment_type || 1);
const coupon = ref(cart.value?.coupon_code ?? null);

const handleDelete = async (id, variantId) => {
  await handleDeleteFromCart(id, variantId, selectedArea.value?.id);
  await fetchCartFromClient(cartId.value);
};

const handleAdd = async (product, variantId) => {
  try {
    await handleAddtoCart(product, variantId, selectedArea.value?.id);
    await fetchCartFromClient(cartId.value);
  } catch (error) {}
};

const handleRemove = async (product, variantId) => {
  try {
    await handleRemoveFromCart(product, variantId, selectedArea.value?.id);
    await fetchCartFromClient(cartId.value);
  } catch (error) {}
};

const handleUpdateCart = async () => {
  try {
    await handleAddtoCart(null, null, selectedArea.value.id);
    await fetchCartFromClient(cartId.value);
    // $toast.success(res.message, { position: "top-right" });
  } catch (error) {}
};

const handleApplyCouponClick = async () => {
  const response = await handleApplyCoupon(cartId.value, coupon.value);
  if (!response.ok) {
    coupon.value = null;
  }
  await fetchCartFromClient(cartId.value);
};

const handleRemoveCoupon = async () => {
  await handleApplyCoupon(cartId.value, null);
  coupon.value = null;
  await fetchCartFromClient(cartId.value);
};

const redeemPoint = ref(cart.value.point > 0 ? cart.value.point : null);
const handleRedeemPointClick = async () => {
  await handleRedeemPoint(cartId.value, redeemPoint.value);
  // if (!response.ok) {
  //   redeemPoint.value = null;
  // }
  await fetchCartFromClient(cartId.value);
};

const handleRemoveRedeemPoint = async () => {
  await handleRedeemPoint(cartId.value, null);
  redeemPoint.value = null;
  await fetchCartFromClient(cartId.value);
};

// const handleUpdatePaymentMethod = async () => {
//   try {
//     await updatePaymentMethod(cartId.value, paymentType.value);
//     await fetchCartFromClient(cartId.value);
//   } catch (error) {
//
//   }
// };

watch(
  [paymentType],
  ([newPaymentType]) => {
    cart.value.payment_type = newPaymentType;
  },
  { immediate: true },
);

const { locale } = useI18n();
let formRules = null;
watchEffect(() => {
  formRules = createFormRules(locale.value);
});

const settings = useSettings();

const updateAreaList = async (district) => {
  selectedDistrict.value = district;
  await getAreaList(district.id);
  selectedArea.value = { id: null, name: "" };
};
</script>
<template>
  <section class="container mb-6 mt-4">
    <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
      <!-- address form -->
      <div class="overflow-hidden rounded-2xl bg-white shadow">
        <h1 class="bg-primary p-4 text-center font-semibold text-white">
          {{ $t("Billing & Shipping Information") }}
        </h1>
        <div v-if="loggedIn" class="mx-6 mt-4 grid grid-cols-2 gap-4">
          <div
            v-for="savedAddress in address?.savedAddressList"
            :key="savedAddress.id"
          >
            <input
              :id="savedAddress.id"
              v-model="selectedAddressId"
              type="radio"
              name="selectedAddress"
              class="peer hidden"
              :value="savedAddress.id"
            />
            <label
              :for="savedAddress.id"
              class="mb-4 flex cursor-pointer flex-col rounded-2xl border p-4 peer-checked:border-primary peer-checked:bg-purple-900 peer-checked:bg-opacity-5"
            >
              <span class="mb-2 font-semibold">
                {{ savedAddress?.address_type }}
              </span>
              <span>{{ savedAddress?.address }} </span>
              <span>
                {{ savedAddress?.area?.name }},
                {{ savedAddress?.district?.district_name }}
              </span>
            </label>
          </div>
          <div v-if="!address?.savedAddressList?.length" class="self-center">
            Please add an address to order
          </div>
          <button
            aria-label="Add Address"
            class="mb-4 flex cursor-pointer flex-col items-center justify-center rounded-2xl border p-4 peer-checked:border-primary peer-checked:bg-purple-900 peer-checked:bg-opacity-5"
            @click="() => addAddressPopup.open()"
          >
            <NuxtIcon name="add" class="mb-4 text-24 text-black" />
            <span class="font-semibold"> {{ $t("Add Address") }}</span>
          </button>
        </div>
        <VeeForm ref="addressForm" class="mb-4 grid grid-cols-2 gap-4 p-6">
          <div>
            <VeeField
              v-model="selectedContactPersonName"
              name="name"
              type="text"
              :placeholder="$t('Full Name')"
              class="w-full rounded-md border border-stroke px-4 py-2"
              :rules="formRules.required"
              :disabled="loggedIn"
            />
            <VeeErrorMessage
              name="name"
              class="ms-2 inline-block text-sm text-red-500"
            />
          </div>
          <div>
            <VeeField
              v-model="profile.email"
              name="email"
              type="email"
              :placeholder="$t('Email')"
              class="w-full rounded-md border border-stroke px-4 py-2"
              :disabled="loggedIn"
            />
          </div>
          <div>
            <VeeField
              v-model="selectedContactPersonNumber"
              name="phone"
              type="tel"
              :placeholder="$t('Phone')"
              class="w-full rounded-md border border-stroke px-4 py-2"
              :rules="formRules.phoneRule"
              :disabled="loggedIn"
            />
            <VeeErrorMessage
              name="phone"
              class="ms-2 inline-block text-sm text-red-500"
            />
          </div>
          <div>
            <VeeField
              v-model="selectedContactPersonZipCode"
              name="zipCode"
              type="text"
              :placeholder="$t('Zip Code')"
              class="w-full rounded-md border border-stroke px-4 py-2"
              :disabled="loggedIn"
            />
            <VeeErrorMessage
              name="zipCode"
              class="ms-2 inline-block text-sm text-red-500"
            />
          </div>
          <div class="col-span-2">
            <VeeField
              v-model="selectedAddressText"
              name="address"
              type="text"
              :placeholder="$t('Address')"
              class="w-full rounded-md border border-stroke px-4 py-2"
              :value="
                profile?.customer_address?.length
                  ? profile?.customer_address[0].address
                  : null
              "
              :rules="formRules.required"
              :disabled="loggedIn"
            />
            <VeeErrorMessage
              name="address"
              class="ms-2 inline-block text-sm text-red-500"
            />
          </div>
          <div>
            <ClientOnly>
              <!-- <VeeField
                v-model="selectedDistrictId"
                name="districtId"
                as="select"
                class="w-full rounded-md border border-stroke px-4 py-2"
                :rules="formRules.required"
                :disabled="loggedIn"
              >
                <option value="" disabled selected>
                  {{ $t("Select City/District") }}
                </option>
                <option
                  v-for="district in address.districtList"
                  :key="`address-${district.id}`"
                  :value="district.id"
                >
                  {{
                    translate(district.district_name, district.district_name_bn)
                  }}
                </option>
              </VeeField> -->
              <VeeField
                type="select"
                name="district"
                v-slot="{ value, setValue }"
                :rules="formRules.idRule"
                v-model="selectedDistrict"
              >
                <VueMultiselect
                  id="addressDistrict"
                  :model-value="value"
                  @update:modelValue="
                    (selectedValue) => setValue(selectedValue)
                  "
                  :options="address?.districtList ?? []"
                  :placeholder="$t('Select City/District')"
                  class="mb-4"
                  :customLabel="
                    ({ district_name, district_name_bn }) =>
                      translate(district_name, district_name_bn)
                  "
                  @select="(value) => updateAreaList(value)"
                  :disabled="loggedIn"
                >
                </VueMultiselect>
              </VeeField>
            </ClientOnly>
            <VeeErrorMessage
              name="district"
              class="ms-2 inline-block text-sm text-red-500"
            />
          </div>
          <div>
            <ClientOnly>
              <!-- <VeeField
                v-model="selectedAreaId"
                name="areaId"
                as="select"
                class="w-full rounded-md border border-stroke px-4 py-2"
                :rules="formRules.required"
                :disabled="loggedIn"
              >
                <option value="" disabled selected>
                  {{ $t("Select Area") }}
                </option>
                <option
                  v-for="area in address.areaList"
                  :key="`address-${area.id}`"
                  :value="area.id"
                >
                  {{ area.name }}
                </option>
              </VeeField> -->

              <VeeField
                type="select"
                name="area"
                v-slot="{ value, setValue }"
                :rules="formRules.idRule"
                v-model="selectedArea"
              >
                <VueMultiselect
                  id="addressArea"
                  :model-value="value"
                  @update:modelValue="
                    (selectedValue) => setValue(selectedValue)
                  "
                  :options="address?.areaList ?? []"
                  :placeholder="$t('Select Area')"
                  :customLabel="({ name, name_bn }) => translate(name, name_bn)"
                  class="mb-4"
                  :disabled="loggedIn"
                >
                </VueMultiselect>
              </VeeField>
            </ClientOnly>
            <VeeErrorMessage
              name="area"
              class="ms-2 inline-block text-sm text-red-500"
            />
          </div>
          <div class="col-span-2">
            <VeeField
              name="note"
              as="textarea"
              class="w-full resize-none rounded-md border border-stroke px-4 py-2"
              rows="2"
              :placeholder="$t('Order note')"
            />
          </div>
        </VeeForm>

        <!-- <div class="my-4 flex items-center gap-2 px-6">
          <input
            id="isAlterAddress"
            v-model="isAlterAddress"
            type="checkbox"
            class="cursor-pointer"
          />
          <label class="cursor-pointer" for="isAlterAddress">
            {{ $t("Ship to different address") }}
          </label>
        </div> -->
        <!-- <VeeForm
          v-show="isAlterAddress"
          ref="alterAddressForm"
          class="mb-4 grid grid-cols-2 gap-4 p-6"
        >
          <div>
            <VeeField
              name="name"
              type="text"
              :placeholder="$t('Full Name')"
              class="w-full rounded-md border border-stroke px-4 py-2"
              :rules="formRules.required"
            />
            <VeeErrorMessage
              name="name"
              class="ms-2 inline-block text-sm text-red-500"
            />
          </div>
          <div>
            <VeeField
              name="email"
              type="email"
              :placeholder="$t('Email')"
              class="w-full rounded-md border border-stroke px-4 py-2"
            />
          </div>
          <div>
            <VeeField
              name="phone"
              type="tel"
              :placeholder="$t('Phone')"
              class="w-full rounded-md border border-stroke px-4 py-2"
              :rules="formRules.required"
            />
            <VeeErrorMessage
              name="phone"
              class="ms-2 inline-block text-sm text-red-500"
            />
          </div>
          <div class="col-span-2">
            <VeeField
              name="address"
              type="text"
              placeholder="Address"
              class="w-full rounded-md border border-stroke px-4 py-2"
              :rules="formRules.required"
            />
            <VeeErrorMessage
              name="address"
              class="ms-2 inline-block text-sm text-red-500"
            />
          </div>
          <div>
            <ClientOnly>
              <VeeField
                v-model="selectedDistrictId"
                name="districtId"
                as="select"
                class="w-full rounded-md border border-stroke px-4 py-2"
                :rules="formRules.required"
                @change="getAreaList(selectedDistrictId)"
              >
                <option value="" disabled selected>
                  {{ $t("Select City/District") }}
                </option>
                <option
                  v-for="district in address.districtList"
                  :key="`alteraddress-${district.id}`"
                  :value="district.id"
                >
                  {{
                    translate(district.district_name, district.district_name_bn)
                  }}
                </option>
              </VeeField>
            </ClientOnly>
            <VeeErrorMessage
              name="districtId"
              class="ms-2 inline-block text-sm text-red-500"
            />
          </div>
          <div>
            <ClientOnly>
              <VeeField
                v-model="selectedAreaId"
                name="areaId"
                as="select"
                class="w-full rounded-md border border-stroke px-4 py-2"
                :rules="formRules.required"
              >
                <option disabled selected>{{ $t("Select Area") }}</option>
                <option
                  v-for="area in address.areaList"
                  :key="`alteraddress-${area.id}`"
                  :value="area.id"
                >
                  {{ translate(area.name, area.name_bn) }}
                </option>
              </VeeField>
            </ClientOnly>
            <VeeErrorMessage
              name="areaId"
              class="ms-2 inline-block text-sm text-red-500"
            />
          </div>
          <div class="col-span-2">
            <VeeField
              name="note"
              as="textarea"
              class="w-full resize-none rounded-md border border-stroke px-4 py-2"
              rows="2"
              :placeholder="$t('Order note')"
            />
          </div>
        </VeeForm> -->
      </div>
      <!-- items list -->
      <ClientOnly>
        <div v-if="cart?.shopping_cart_items?.length">
          <div class="mb-4 overflow-hidden rounded-2xl bg-white shadow">
            <h2 class="bg-primary p-4 text-center font-semibold text-white">
              {{ $t("Total Items") }} ({{ $n(totalItems, "integer") }})
            </h2>
            <div class="p-6">
              <div
                v-for="(product, index) in cart.shopping_cart_items"
                :key="product.id"
                class="flex gap-2"
                :class="{
                  'mb-4 border-b border-b-stroke':
                    index + 1 !== cart.shopping_cart_items?.length,
                }"
              >
                <NuxtLink :to="`/products/${product?.slug}`">
                  <ImageComponent
                    class="aspect-square h-[5rem] shrink-0 rounded-md"
                    :src="product?.thumbnail_img_url"
                    :alt="product?.name"
                  />
                </NuxtLink>
                <div class="w-full">
                  <div class="mb-2 flex gap-2">
                    <div class="max-lines-2">
                      <NuxtLink :to="`/products/${product?.slug}`">
                        {{ translate(product?.name, product?.name_bn) }}
                      </NuxtLink>
                    </div>
                    <NuxtIcon
                      name="delete"
                      class="ms-auto shrink-0 text-[1.25rem] hover:text-red-500"
                      role="button"
                      aria-label="remove item from cart"
                      @click="
                        () =>
                          handleDelete(
                            product.product_id,
                            product.product_variant_id,
                          )
                      "
                    />
                  </div>
                  <div class="mb-2 flex justify-between">
                    <div
                      v-if="
                        product?.unit &&
                        product?.unit_value &&
                        Number(product.unit_value) > 0
                      "
                    >
                      ({{
                        getProductUnitText(
                          $n(
                            Number(product.unit_value),
                            hasDecimals(product?.unit_value)
                              ? "decimal"
                              : "integer",
                          ),
                          translate(
                            product?.unit?.name,
                            product?.unit?.name_bn,
                          ),
                        )
                      }})
                    </div>
                    <div class="ms-auto">
                      {{ $n(Number(product?.qty), "integer") }}X ৳{{
                        $n(Number(product?.price), "decimal")
                      }}
                    </div>
                  </div>
                  <div class="flex justify-between">
                    <div
                      class="flex w-fit overflow-hidden rounded-md border border-primary text-white"
                      :class="{
                        'mb-4': index + 1 !== cart.shopping_cart_items?.length,
                      }"
                    >
                      <button
                        class="flex aspect-square w-[2.5rem] items-center justify-center bg-primary disabled:cursor-not-allowed"
                        aria-label="Remove item from cart"
                        :disabled="product?.qty <= 1"
                        @click="
                          () =>
                            handleRemove(product, product.product_variant_id)
                        "
                      >
                        <NuxtIcon name="remove" class="text-24" />
                      </button>
                      <div
                        class="flex h-[2.5rem] w-[5rem] items-center justify-center text-body"
                      >
                        {{ $n(Number(product?.qty), "integer") }}
                      </div>
                      <button
                        class="flex aspect-square w-[2.5rem] items-center justify-center bg-primary"
                        aria-label="Add item to cart"
                        @click="
                          () => handleAdd(product, product.product_variant_id)
                        "
                      >
                        <NuxtIcon name="add" class="text-24" />
                      </button>
                    </div>
                    <div class="font-semibold text-success">
                      ৳{{
                        $n(
                          Number(product?.qty) * Number(product?.price),
                          "decimal",
                        )
                      }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <NuxtLink
            to="/"
            class="mb-4 inline-block w-full rounded-2xl bg-success p-3 text-center font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Continue Shopping"
          >
            {{ $t("Continue Shopping") }}
          </NuxtLink>
          <div
            class="mb-4 flex justify-between rounded-2xl bg-white p-4 font-semibold shadow"
          >
            <div>{{ $t("Total Weight(kg)") }}</div>
            <div>{{ $n(Number(cart.product_weight), "decimal") }}</div>
          </div>
          <div
            v-if="loggedIn"
            class="join mb-4 w-full rounded-2xl bg-white p-4 shadow"
          >
            <input
              v-model="coupon"
              type="text"
              :placeholder="$t('Enter valid coupon code')"
              class="inline-block w-full border border-stroke px-4"
              :disabled="cart.coupon_code"
            />
            <button
              v-if="!cart.coupon_code"
              class="join-item w-[120px] rounded-md bg-secondary px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
              :disabled="!coupon"
              @click="handleApplyCouponClick"
            >
              {{ $t("Apply") }}
            </button>
            <button
              v-else
              class="join-item w-[120px] rounded-md bg-red-500 px-4 py-2 text-white"
              @click="handleRemoveCoupon"
            >
              {{ $t("Remove") }}
            </button>
          </div>
          <div
            v-if="loggedIn && settings?.point_setup?.is_active === '1'"
            class="mb-4 rounded-2xl bg-white p-4 shadow"
          >
            <VeeForm @submit="handleRedeemPointClick">
              <div class="join mb-4 w-full">
                <VeeField
                  v-model="redeemPoint"
                  name="redeemPoint"
                  type="text"
                  :placeholder="$t('Enter points you want to redeem')"
                  class="inline-block w-full border border-stroke px-4"
                  :rules="formRules.onlyNumbers"
                  :disabled="cart.point > 0"
                />
                <button
                  v-if="!cart.point"
                  type="submit"
                  class="join-item w-[120px] rounded-md bg-secondary px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
                  :disabled="!redeemPoint"
                >
                  {{ $t("Redeem") }}
                </button>
                <button
                  v-else
                  type="button"
                  class="join-item w-[120px] rounded-md bg-red-500 px-4 py-2 text-white"
                  @click="handleRemoveRedeemPoint"
                >
                  {{ $t("Remove") }}
                </button>
              </div>
              <VeeErrorMessage
                name="redeemPoint"
                class="mb-4 ms-2 inline-block -translate-y-2 text-sm text-red-500"
              />
            </VeeForm>
            <div>
              {{ $t("You have") }}
              {{
                $n(
                  Number(availablePoint),
                  hasDecimals(availablePoint) ? "decimal" : "integer",
                )
              }}
              {{ $t("points") }} = ৳{{ $n(Number(pointAmount), "decimal") }}
            </div>
          </div>
          <div
            v-if="!loggedIn"
            class="mb-4 flex items-center justify-between gap-2 rounded-2xl bg-white p-4 shadow"
          >
            <p>{{ $t("Signin/Signup to apply coupon and redeem points") }}</p>
            <NuxtLink
              to="/signin"
              class="inline-block w-fit shrink-0 rounded-md bg-secondary p-2 text-center text-white"
            >
              {{ $t("Sign In") }}
            </NuxtLink>
          </div>
          <div
            class="mb-4 flex items-center justify-between rounded-2xl bg-white p-4 shadow"
          >
            <div class="flex items-center gap-2">
              <input
                id="cashOnDelivery"
                v-model="paymentType"
                type="radio"
                class="cursor-pointer"
                name="paymentType"
                :value="1"
                @change="handleUpdateCart"
              />
              <label for="cashOnDelivery" class="cursor-pointer">
                {{ $t("Cash on Delivery") }}
              </label>
            </div>
            <div class="flex items-center gap-2">
              <input
                id="onlinePayment"
                v-model="paymentType"
                type="radio"
                class="cursor-pointer"
                name="paymentType"
                :value="2"
                @change="handleUpdateCart"
              />
              <label for="onlinePayment" class="cursor-pointer">
                {{ $t("Online Payment") }}
              </label>
            </div>
          </div>
          <div class="mb-6 rounded-2xl bg-white p-4 shadow">
            <div class="mb-4 flex justify-between">
              <span class="font-semibold">
                {{ $t("Sub total (Qty x Price)") }}
              </span>
              <span
                >৳{{ $n(Number(cart?.product_price_total), "decimal") }}</span
              >
            </div>
            <div class="mb-4 flex justify-between">
              <span class="font-semibold">{{ $t("VAT") }}</span>
              <span>৳{{ $n(Number(cart?.vat_amount), "decimal") }} </span>
            </div>
            <div class="mb-4 flex justify-between">
              <span class="font-semibold">{{ $t("Shipping Charge") }}</span>
              <span>৳{{ $n(Number(cart?.delivery_charge), "decimal") }}</span>
            </div>
            <div class="mb-4 flex justify-between">
              <span class="font-semibold">{{ $t("Shipping Discount") }}</span>
              <span>
                ৳{{ $n(Number(cart?.delivery_charge_discount), "decimal") }}
              </span>
            </div>
            <div class="mb-4 flex justify-between">
              <span class="font-semibold">{{ $t("Discount") }}</span>
              <span> ৳{{ $n(Number(cart?.discount_amount), "decimal") }} </span>
            </div>
            <div class="mb-4 flex">
              <span class="font-semibold">
                {{ $t("Coupon Discount") }}
              </span>
              <span v-if="cart.coupon_code" class="italic">
                ({{ cart.coupon_code }})
              </span>
              <span class="ms-auto">
                ৳{{ $n(Number(cart?.coupon_discount_amount), "decimal") }}
              </span>
            </div>
            <div class="mb-4 flex">
              <span class="font-semibold">{{ $t("Point Discount") }}</span>
              <span v-if="cart.point_discount_amount" class="italic">
                ({{ cart.point }})
              </span>
              <span class="ms-auto">
                ৳{{ $n(Number(cart?.point_discount_amount), "decimal") }}
              </span>
            </div>
            <hr class="mb-4 border-secondary" />
            <div v-if="paymentType === 1" class="mb-4 flex justify-between">
              <span class="font-semibold">{{ $t("COD Charge") }} </span>
              <span>৳{{ $n(Number(cart?.cod_charge), "decimal") }}</span>
            </div>
            <div v-else class="mb-4 flex justify-between">
              <span class="font-semibold">{{
                $t("Online Payment Charge")
              }}</span>
              <span>৳{{ $n(Number(cart?.online_charge), "decimal") }}</span>
            </div>
            <div class="mb-4 flex justify-between font-semibold">
              <span>{{ $t("Grand Total") }}</span>
              <span>৳{{ $n(Number(cart?.grand_total), "decimal") }} </span>
            </div>
          </div>
          <div
            class="mx-auto mb-4 flex w-2/3 items-center justify-center gap-2"
          >
            <input
              id="acceptTnC"
              v-model="acceptTnc"
              type="checkbox"
              class="cursor-pointer"
            />
            <label for="acceptTnC" class="cursor-pointer">
              {{ $t(`I have read and agree to the website's`) }}
              <NuxtLink
                to="/our-policy"
                target="_blank"
                class="font-bold text-primary hover:underline"
              >
                {{ $t("terms and conditions, privacy policy,") }}
              </NuxtLink>
              {{ $t("and") }}
              <NuxtLink
                to="/our-policy"
                target="_blank"
                class="font-bold text-primary hover:underline"
                >{{ $t("refund policy") }}</NuxtLink
              >.
            </label>
          </div>
          <button
            class="w-full rounded-2xl bg-success p-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Confirm Order"
            :disabled="!totalItems === 0 || !acceptTnc"
            @click="() => handleShouldConfirmOrder()"
          >
            {{ $t("Confirm Order") }}
          </button>
        </div>
        <div v-else>
          <div class="mb-4 overflow-hidden rounded-2xl bg-white shadow">
            <h2 class="bg-primary p-4 text-center font-semibold text-white">
              {{ $t("Total Items") }}
            </h2>
            <h4 class="text-md font-se mb-4 py-6 text-center">
              {{ $t("Cart is empty") }}
            </h4>
            <div class="mb-4 px-4">
              <NuxtLink
                to="/"
                class="inline-block w-full rounded-2xl bg-success p-3 text-center font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Continue Shopping"
              >
                {{ $t("Continue Shopping") }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </ClientOnly>
    </div>
    <!-- <ConfirmModal ref="confirm" @yes="handleConfirmOrder" /> -->
    <OTPForm ref="otpForm" @submit="handleConfirmOrder" />
    <AddAddressPopup ref="addAddressPopup" />
  </section>
</template>
