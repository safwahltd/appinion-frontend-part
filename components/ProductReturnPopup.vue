<script setup>
import VueMultiselect from "vue-multiselect";
import "vue-multiselect/dist/vue-multiselect.css";
const { returnReasons } = defineProps(["returnReasons"]);

const { session } = useUserSession();
const translate = useTranslateField();
const returnOrderForm = ref(false);
const selectedProduct = ref(null);

const handleShowModal = (product) => {
  selectedProduct.value = product;
  returnOrderForm.value = true;
};
const { $toast } = useNuxtApp();
const emit = defineEmits(["refreshData"]);

const siteLogo = useState("siteLogo");

const selectedType = ref(null);
const products = ref([]);
const requests = ref(1);
const returnQuantity = ref(null);
const returnReason = ref(null);
const returnReasonDetails = ref(null);
const selection = ref([
  {
    product: null,
    productVariant: null,
    quantity: null,
  },
]);
const isReuquestFormValid = computed(() => {
  if (selectedType.value?.name === "Exchange") {
    return (
      selection.value.every(
        (item) => item.product && item.productVariant && item.quantity,
      ) &&
      returnReason.value &&
      returnReasonDetails.value &&
      returnQuantity.value
    );
  } else if (selectedType.value?.name === "Return") {
    return (
      returnReason.value && returnReasonDetails.value && returnQuantity.value
    );
  }
});

const handleQuantityChange = (e) => {
  if (!isPositiveInteger(e.target.value) || Number(e.target.value) === 0) {
    e.target.value = "";
  }
};

const onSearchChange = useDebounce((search) => {
  fetchProducts(search);
}, 500);

const loadingProducts = ref(false);
const fetchProducts = async (search) => {
  try {
    loadingProducts.value = true;
    const data = await useLiveFetch("/products", {
      query: { search, limit: 10 },
    });
    products.value = data?.data?.products?.data || [];
  } catch (error) {
    console.error(error);
  } finally {
    loadingProducts.value = false;
  }
};

const handleAddProductRequest = () => {
  requests.value += 1;
  selection.value.push({
    product: null,
    productVariant: null,
    quantity: null,
  });
};

const handleRemoveProductRequest = (e, request) => {
  requests.value -= 1;
  selection.value.splice(request - 1, 1);
};

const handleSubmit = async () => {
  let body = {
    order_product_id: selectedProduct.value.id,
    order_id: selectedProduct.value.order_id,
    type: selectedType.value.name.toLowerCase(),
    return_reason_id: returnReason.value.id,
    detail: returnReasonDetails.value,
    returned_qty: Number(returnQuantity.value),
    exchange_meta_data: selection.value[0]?.product
      ? selection.value.map((item) => ({
          product_id: item.product.id,
          product_name: item.product.name,
          product_variant_id: item.productVariant.id,
          product_variant_name: item.productVariant.name,
          requested_qty: item.quantity,
        }))
      : null,
  };

  //
  // return

  try {
    await useLiveFetch(`/product-retrun-request`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.value.token}`,
        "Content-Type": "application/json",
      },
      body,
      onResponse: async ({ response }) => {
        if (response.status === 200) {
          // reset form values
          requests.value = 1;
          returnQuantity.value = null;
          returnReason.value = null;
          returnReasonDetails.value = null;
          selection.value = [
            {
              product: null,
              productVariant: null,
              quantity: null,
            },
          ];

          $toast.success(response._data.message);
          // refesh order details
          emit("refreshData");
          returnOrderForm.value = false;
        } else {
          $toast.error(response._data.message);
        }
      },
    });
  } catch (error) {
    console.error(error);
  }
};

defineExpose({
  handleShowModal,
});
</script>
<template>
  <teleport to="body">
    <input
      type="checkbox"
      id="my_modal_7"
      class="modal-toggle"
      v-model="returnOrderForm"
    />
    <div id="return-order" class="modal" role="dialog">
      <div class="modal-box max-w-[46rem] bg-white p-6">
        <button
          class="btn btn-circle btn-ghost btn-sm absolute right-1 top-1 outline-none"
          aria-label="close-popup"
          @click="returnOrderForm = false"
        >
          ✕
        </button>
        <ImageComponent
          :src="siteLogo"
          alt="safwahtmart"
          width="248"
          height="48"
          class-name="w-[9.375rem] lg:w-[15.5rem] h-[1.875rem] lg:h-[3rem] object-cover mx-auto mb-6"
          :placeholder-class="`w-[9.375rem] h-[1.875rem] lg:w-[15.5rem] lg:h-[3rem] object-cover mx-auto`"
          :loading="`eager`"
        />
        <p class="mb-6 text-center">Product Return Request</p>
        <form @submit.prevent="handleSubmit">
          <div class="mb-4">
            <label for="exchangeType" class="mb-2 flex gap-1 font-medium">
              {{ $t("Return or Exchange") }}
              <span class="text-red-500">*</span>
            </label>
            <VueMultiselect
              id="exchangeType"
              v-model="selectedType"
              :options="[
                {
                  name: 'Return',
                  name_bn: 'রিটার্ন',
                  id: 'Return',
                },
                {
                  name: 'Exchange',
                  name_bn: 'এক্সচেঞ্জ',
                  id: 'Exchange',
                },
              ]"
              :placeholder="$t('Select Type')"
              :customLabel="({ name, name_bn }) => translate(name, name_bn)"
            >
            </VueMultiselect>
          </div>
          <div class="mb-4">
            <label for="returnReason" class="mb-2 flex gap-1 font-medium">
              {{ $t(`Reason`) }}
              <span class="text-red-500">*</span>
            </label>
            <VueMultiselect
              id="returnReason"
              v-model="returnReason"
              :options="returnReasons.data"
              label="title"
              :placeholder="$t('Select Reason')"
            >
            </VueMultiselect>
          </div>
          <div class="mb-6">
            <label class="mb-2 inline-block font-medium">
              {{ $t("Enter Quantity") }}
              <span class="text-red-500">*</span>
            </label>
            <input
              v-model="returnQuantity"
              type="text"
              :placeholder="$t('Enter Quantity')"
              class="w-full rounded-md border border-stroke px-4 py-2"
              @keyup="handleQuantityChange"
            />
          </div>
          <div class="mb-4">
            <label class="mb-2 flex gap-1 font-medium">
              {{ $t("Reason Details") }}
              <span class="text-red-500">*</span>
            </label>
            <textarea
              v-model="returnReasonDetails"
              class="w-full resize-none rounded-md border border-stroke px-4 py-2"
              rows="5"
              :placeholder="$t('Type details')"
            />
          </div>
          <template v-if="selectedType?.name === 'Exchange'">
            <template v-for="request in requests" :key="request">
              <!-- products -->
              <div>
                <div class="mb-2 flex items-center justify-between font-medium">
                  <span>
                    {{ $t("Select New Product") }}
                    <span class="text-red-500">*</span>
                  </span>
                  <button
                    @click.stop.prevent="handleRemoveProductRequest(request)"
                  >
                    <nuxt-icon
                      name="delete"
                      class="text-xl hover:text-red-500"
                    ></nuxt-icon>
                  </button>
                </div>
                <VueMultiselect
                  v-model="selection[request - 1].product"
                  :options="products"
                  :customLabel="({ name, sku }) => name ?? sku"
                  placeholder="Search by product name"
                  :loading="loadingProducts"
                  open-direction="bottom"
                  @open="onSearchChange"
                  @search-change="onSearchChange"
                  @select="selection[request - 1].productVariant = null"
                  class="mb-4"
                  track-by="id"
                >
                  <template #noOptions>
                    <div>{{ $t("Product List Empty") }}</div>
                  </template>
                </VueMultiselect>
              </div>
              <!-- variants -->
              <div>
                <label class="mb-2 inline-block font-medium">
                  {{ $t("Select New Product Variant") }}
                  <span class="text-red-500">*</span>
                </label>

                <VueMultiselect
                  v-model="selection[request - 1].productVariant"
                  :options="selection[request - 1]?.product?.variants ?? []"
                  :customLabel="({ name, sku }) => name ?? sku"
                  placeholder="Select Product Variant"
                  open-direction="bottom"
                  track-by="variants.id"
                  class="mb-4"
                  :disabled="!selection[request - 1].product"
                >
                  <template #noOptions>
                    <div>{{ $t("Variant List Empty") }}</div>
                  </template>
                </VueMultiselect>
              </div>
              <div class="mb-6">
                <label class="mb-2 inline-block font-medium">
                  {{ $t("Enter Quantity") }}
                  <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="selection[request - 1].quantity"
                  type="text"
                  :placeholder="$t('Enter Quantity')"
                  class="w-full rounded-md border border-stroke px-4 py-2"
                  @keyup="handleQuantityChange"
                />
              </div>
              <div
                v-if="request !== requests"
                class="mb-6 border border-primary"
              ></div>
            </template>

            <button
              type="button"
              class="mb-4 flex h-[2.5rem] w-full items-center justify-center rounded-md border border-black disabled:cursor-not-allowed disabled:opacity-50"
              @click="handleAddProductRequest"
            >
              <NuxtIcon name="add" class="text-2xl"></NuxtIcon>
              <span class="ml-2">{{ $t("Add Product") }}</span>
            </button>
          </template>

          <button
            type="submit"
            class="flex h-[2.5rem] w-full items-center justify-center rounded-md border border-primary bg-primary text-white disabled:cursor-not-allowed disabled:opacity-50"
            :disabled="!isReuquestFormValid"
          >
            {{ $t("Submit") }}
          </button>
        </form>
      </div>
    </div>
  </teleport>
</template>
