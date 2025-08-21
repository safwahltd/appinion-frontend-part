<script setup>
const confirm = ref(null);

const handleShowModal = (id) => {
  confirm.value.id = id;
  confirm.value.modal.showModal();
};

const { session } = useUserSession();
const { data: requests } = await useServerFetch("/my-product-requests-list", {
  headers: {
    Authorization: `Bearer ${session.value.token}`,
  },
});

const showProductPopup = useState("showProductPopup", () => false);
const popupProductSlug = useState("popupProductSlug", () => null);

const handleAdd = (slug) => {
  showProductPopup.value = true;
  popupProductSlug.value = slug;
};

const { $toast } = useNuxtApp();
const handleDelete = async () => {
  try {
    await useLiveFetch(`/product-requests/${confirm.value.id}`, {
      headers: {
        Authorization: `Bearer ${session.value.token}`,
      },
      method: "DELETE",
      onResponse: async ({ response }) => {
        if (response.status === 200) {
          $toast.success(response._data.message);
          try {
            await useLiveFetch("/my-product-requests-list", {
              headers: {
                Authorization: `Bearer ${session.value.token}`,
              },
              onResponse: async ({ response }) => {
                requests.value.data = response?._data?.data ?? [];
              },
            });
          } catch (error) {}
        } else {
          $toast.error(response._data.message);
        }
      },
    });
  } catch (error) {}
};

const translate = useTranslateField();

const headers = [
  { text: "SKU", value: "product.sku" },
  { text: "Product Name", value: "product" },
  { text: "Price", value: "product.selling_price" },
  { text: "Status", value: "status" },
  { text: "Actions", value: "actions" },
];

useSeoMeta({
  title: "Product Request",
});
</script>
<template>
  <div>
    <div class="mb-20">
      <ClientOnly>
        <EasyDataTable
          :headers="headers"
          :items="requests?.data"
          table-class-name="customize-table"
          header-text-direction="start"
          body-text-direction="start"
          :rows-per-page="10"
          alternating
        >
          <template #header-sku="header">
            {{ $t(header.text) }}
          </template>
          <template #header-product="header">
            {{ $t(header.text) }}
          </template>
          <!-- eslint-disable-next-line vue/valid-v-slot -->
          <template #header-product.selling_price="header">
            {{ $t(header.text) }}
          </template>
          <template #header-actions="header">
            {{ $t(header.text) }}
          </template>
          <template #item-product="{ product }">
            <div class="flex items-center gap-2">
              <NuxtLink :to="`/products/${product.slug}`">
                <ImageComponent
                  width="32"
                  height="32"
                  :src="product.thumbnail_img_url"
                  :alt="product.name"
                  class="aspect-square max-w-8 rounded-full"
                />
              </NuxtLink>
              <div>
                <NuxtLink :to="`/products/${product.slug}`">
                  {{
                    getFormattedTitle(translate(product.name, product.name_bn))
                  }}
                </NuxtLink>
              </div>
            </div>
          </template>
          <!-- eslint-disable vue/valid-v-slot -->
          <template #item-product.selling_price="{ product }">
            ৳{{ $n(Number(product.selling_price), "decimal") }}
          </template>
          <template #item-product.status="{ status, request_status }">
            {{ status === "approved" ? request_status : status }}
          </template>
          <template #item-actions="{ product, request_status, id }">
            <div class="flex items-center gap-2">
              <button
                :disabled="request_status !== 'In Stock'"
                @click="() => handleAdd(product.slug)"
              >
                <NuxtIcon
                  name="shopping_cart"
                  class="cursor-pointer text-24 transition ease-in-out"
                  :class="{
                    'text-grey': request_status !== 'In Stock',
                  }"
                />
              </button>
              <NuxtIcon
                name="delete"
                class="cursor-pointer text-24 transition ease-in-out hover:text-primary"
                @click="() => handleShowModal(id)"
              />
            </div>
          </template>
        </EasyDataTable>
      </ClientOnly>
    </div>
    <ConfirmModal ref="confirm" @yes="handleDelete" />
  </div>
</template>
