<script setup>
const { id } = useRoute().params;
const { session } = useUserSession();

const { data: orderedProducts } = await useServerFetch(
  `/my-order-details/${id}`,
  {
    headers: {
      Authorization: `Bearer ${session.value.token}`,
    },
  },
);

const { data: returnReasons } = await useServerFetch(`/return-reason-list`, {
  headers: {
    Authorization: `Bearer ${session.value.token}`,
  },
});

const fetchOrderedProducts = async () => {
  await useLiveFetch(`/my-order-details/${id}`, {
    headers: {
      Authorization: `Bearer ${session.value.token}`,
    },
    onResponse: ({ response }) => {
      if (response.status === 200) {
        orderedProducts.value = response._data;
      }
    },
  });
};

const returnOrderPopup = ref(null);
const handleShowModal = (product) => {
  if (returnOrderPopup.value?.handleShowModal) {
    returnOrderPopup.value?.handleShowModal(product);
  }
};

const settings = useSettings();
const translate = useTranslateField();
</script>
<template>
  <h1 class="mb-5 text-xl font-black text-primary">
    {{ $t("Order") }} {{ $t("ID") }}: {{ orderedProducts?.data?.serial_no }}
  </h1>
  <div class="mb-5 overflow-x-auto">
    <table class="table text-center">
      <thead class="bg-primary text-base font-medium text-white">
        <tr>
          <td class="rounded-tl-md">SKU</td>
          <td>{{ $t("Product Name") }}</td>
          <td>{{ $t("Price") }}</td>
          <td>{{ $t("Status") }}</td>
          <td class="rounded-tr-md">{{ $t("Actions") }}</td>
        </tr>
      </thead>
      <tbody class="text-[0.875rem] font-normal">
        <tr
          v-for="(product, index) in orderedProducts?.data?.order_products"
          :key="`${index}`"
        >
          <td
            :class="{
              'rounded-bl-md':
                index === orderedProducts?.data?.order_products?.length - 1,
            }"
          >
            {{ product.product_variant.sku }}
          </td>
          <td class="min-w-[200px]">
            <div class="flex items-center justify-start gap-2">
              <NuxtLink :to="`/products/${product.product.slug}`">
                <ImageComponent
                  width="32"
                  height="32"
                  :src="product.product.thumbnail_img_url"
                  :alt="product.product.name"
                  class-name="aspect-square max-w-8 rounded-full"
                />
              </NuxtLink>
              <NuxtLink :to="`/products/${product.product.slug}`">
                {{
                  getFormattedTitle(
                    translate(
                      product.product_variant.name,
                      product.product_variant.name_bn,
                    ),
                  )
                }}
              </NuxtLink>
            </div>
          </td>
          <td>৳{{ product.selling_price }}</td>
          <td>{{ orderedProducts?.data?.order_status?.name }}</td>
          <td
            :class="{
              'rounded-br-md':
                index === orderedProducts?.data?.order_products?.length - 1,
            }"
          >
            <div class="flex items-center justify-center gap-2">
              <button
                :disabled="
                  !(
                    orderedProducts?.data?.order_status?.name === 'Delivered' &&
                    product.product.is_refundable === 1 &&
                    product?.is_returned === 0 &&
                    settings?.website_settings?.return_order_on === '1'
                  )
                "
                class="disabled:cursor-not-allowed disabled:opacity-50"
                @click="() => handleShowModal(product)"
              >
                <NuxtIcon
                  name="redo"
                  class="text-24 transition ease-in-out hover:text-primary"
                  aria-label="return order"
                />
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <ProductReturnPopup
    ref="returnOrderPopup"
    :returnReasons="returnReasons"
    @refreshData="fetchOrderedProducts"
  />
</template>
