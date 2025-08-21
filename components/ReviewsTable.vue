<script setup>
const translate = useTranslateField();
const { session } = useUserSession();
const { data } = await useServerFetch("/my-reviews", {
  headers: {
    Authorization: `Bearer ${session.value.token}`,
  },
});
const reviews = ref(data?.value?.data ?? []);

const confirm = ref(null);
const handleShowModal = (id) => {
  confirm.value.id = id;
  confirm.value.modal.showModal();
};
const handleDelete = async () => {
  try {
    await useLiveFetch(`/product-review-delete/${confirm.value.id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${session.value.token}`,
      },
      onResponse: async ({ response }) => {
        if (response.status === 200) {
          $toast.success(response._data.message);
          try {
            await fetchReviewsOnClient();
            confirm.value.id = null;
            confirm.value.modal.close();
          } catch (error) {}
        } else {
          $toast.error(response._data.message);
        }
      },
    });
  } catch (error) {}
};

const addReviewPopup = ref(null);
const rating = ref(0);
const ratingDetails = ref(null);
const selectedProductId = ref(null);
const slectedOrderId = ref(null);
const { $toast } = useNuxtApp();

const fetchReviewsOnClient = async () => {
  try {
    const data = await useLiveFetch("/my-reviews", {
      headers: {
        Authorization: `Bearer ${session.value.token}`,
      },
    });
    reviews.value = data?.data ?? [];
  } catch (error) {}
};

const handleOpenAddReviewPopup = (productId, orderId) => {
  addReviewPopup.value.showModal();
  selectedProductId.value = productId;
  slectedOrderId.value = orderId;
};
const handleSubmitReview = async (value, { resetForm }) => {
  addReviewPopup.value.close();

  try {
    await useLiveFetch("/product-review", {
      headers: {
        Authorization: `Bearer ${session.value.token}`,
      },
      method: "POST",
      body: {
        rating: rating.value,
        note: ratingDetails.value,
        order_product_id: slectedOrderId.value,
        product_id: selectedProductId.value,
      },
      onResponse: async ({ response }) => {
        if (response.status === 200) {
          $toast.success(response._data.message);
          try {
            resetForm();
            rating.value = 0;
            await fetchReviewsOnClient();
          } catch (error) {}
        } else {
          $toast.error(response._data.message);
        }
      },
    });
  } catch (error) {}
};

const headers = [
  { text: "SKU", value: "product.sku" },
  { text: "Product Name", value: "product", width: 200 },
  { text: "Ratings", value: "reviewRating" },
  { text: "Product Review", value: "reviewNote", width: 400 },
  { text: "Actions", value: "actions" },
];

useSeoMeta({
  title: "Reviews",
});
</script>
<template>
  <div>
    <h1 class="mb-5 text-xl font-black text-primary">{{ $t("Reviews") }}</h1>
    <div class="mb-20">
      <ClientOnly>
        <EasyDataTable
          :headers="headers"
          :items="reviews"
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
          <template #header-reviewEating="header">
            {{ $t(header.text) }}
          </template>
          <template #header-reviewNote="header">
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
          <template #item-reviewRating="{ review }">
            <div class="flex justify-start gap-1">
              <NuxtIcon
                v-for="n in 5"
                :key="`${n}`"
                name="kid_star_fill"
                class="text-24"
                :class="[
                  (n <= review?.rating ?? 0) ? 'text-gold' : 'text-grey',
                ]"
              />
            </div>
          </template>
          <template #item-reviewNote="{ review }">
            {{ review?.note }}
          </template>

          <template #item-actions="{ review, product_id, id }">
            <div class="flex items-center justify-start gap-2">
              <div class="flex items-center justify-end gap-2">
                <NuxtIcon
                  v-if="!review"
                  role="button"
                  aria-label="add-review"
                  name="add"
                  class="cursor-pointer text-24 transition ease-in-out hover:text-primary"
                  @click="() => handleOpenAddReviewPopup(product_id, id)"
                />

                <NuxtIcon
                  v-else
                  role="button"
                  aria-label="delete-review"
                  name="delete"
                  size="24px"
                  class="cursor-pointer text-24 transition ease-in-out hover:text-primary"
                  @click="() => handleShowModal(review?.id)"
                />
              </div>
            </div>
          </template>
        </EasyDataTable>
      </ClientOnly>
    </div>
    <ConfirmModal ref="confirm" @yes="handleDelete" />
    <dialog id="return-order" ref="addReviewPopup" class="modal">
      <div class="modal-box max-w-[23rem] bg-white p-6">
        <button
          class="btn btn-circle btn-ghost btn-sm absolute right-2 top-2 outline-none"
          aria-label="close-popup"
          @click="addReviewPopup.close()"
        >
          ✕
        </button>
        <h5 class="mb-4 font-semibold text-primary">Add your review</h5>
        <VeeForm @submit="handleSubmitReview">
          <div class="mb-4 flex w-full items-center gap-1">
            <div v-for="(n, index) in 5" :key="`${index}`">
              <input
                :id="n"
                v-model="rating"
                type="radio"
                name="rating"
                :value="n"
                class="hidden"
              />
              <label :for="n" class="cursor-pointer">
                <NuxtIcon
                  name="kid_star_fill"
                  class="text-3xl"
                  :class="n <= rating ? 'text-gold' : 'text-[#E9E9E9]'"
                  @click="rating = n"
                />
              </label>
            </div>
            <div class="ms-3">( {{ rating }} )</div>
          </div>
          <VeeField
            v-model="ratingDetails"
            name="ratingDetails"
            as="textarea"
            placeholder="Write your thoughts..."
            class="mb-4 w-full resize-none rounded-md border border-stroke px-4 py-2"
            rows="4"
          />
          <div class="flex justify-end gap-4 text-white">
            <button
              type="button"
              class="flex-1 rounded-md bg-grey px-3 py-1"
              @click="addReviewPopup.close()"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="flex-1 rounded-md bg-primary px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50"
              :disabled="rating === 0"
            >
              Submit
            </button>
          </div>
        </VeeForm>
      </div>
    </dialog>
  </div>
</template>
