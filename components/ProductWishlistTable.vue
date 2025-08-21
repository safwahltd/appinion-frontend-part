<script setup>
const confirm = ref(null);
const handleShowModal = (id) => {
  confirm.value.id = id;
  confirm.value.modal.showModal();
};

const { wishlist, unWishlistProduct, fetchWishlistClient } = useWishlist();
const handleDelete = async () => {
  await unWishlistProduct(confirm.value.id);
  await fetchWishlistClient();
};

const showProductPopup = useState("showProductPopup", () => false);
const popupProductSlug = useState("popupProductSlug", () => null);

const handleAdd = (slug) => {
  showProductPopup.value = true;
  popupProductSlug.value = slug;
};

const translate = useTranslateField();

const headers = [
  { text: "SKU", value: "product.sku" },
  { text: "Product Name", value: "product" },
  { text: "Price", value: "selling_price" },
  { text: "Actions", value: "actions" },
];

useSeoMeta({
  title: "Wishlist",
});
</script>
<template>
  <div class="mb-20">
    <ClientOnly>
      <EasyDataTable
        :headers="headers"
        :items="wishlist"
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
        <template #header-selling_price="header">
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
        <template #item-selling_price="{ product }">
          ৳{{ $n(Number(product.selling_price), "decimal") }}
        </template>
        <template #item-actions="{ product, product_id }">
          <div class="flex items-center justify-start gap-2">
            <NuxtIcon
              name="shopping_cart"
              class="cursor-pointer text-24 transition ease-in-out hover:text-primary"
              @click="() => handleAdd(product.slug)"
            />
            <NuxtIcon
              name="delete"
              class="cursor-pointer text-24 transition ease-in-out hover:text-primary"
              @click="() => handleShowModal(product_id)"
            />
          </div>
        </template>
      </EasyDataTable>
    </ClientOnly>
    <ConfirmModal ref="confirm" @yes="handleDelete" />
  </div>
</template>
