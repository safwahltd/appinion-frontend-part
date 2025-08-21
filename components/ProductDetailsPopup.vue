<script setup>
const showProductPopup = useState("showProductPopup");
const productDetailsPopupRef = ref(null);
const mainSwiper = ref(null);
const thumbsSwiper = ref(null);

const popupProductSlug = useState("popupProductSlug");
const product = ref(null);
const productLoading = ref(false);

watch(showProductPopup, async (newValue) => {
  if (newValue) {
    productDetailsPopupRef.value.showModal();
    await fetchProductDetails();
  } else {
    productDetailsPopupRef.value.close();
  }
});
const handleProductPopupClose = () => {
  showProductPopup.value = false;
  product.value = null;

  if (mainSwiper.value) {
    mainSwiper.value.destroy(true, true);
    mainSwiper.value = null;
  }
  if (thumbsSwiper.value) {
    thumbsSwiper.value.destroy(true, true);
    thumbsSwiper.value = null;
  }
};

const selectedVariantId = ref(null);
const fetchProductDetails = async () => {
  try {
    const { data } = await useLiveFetch(`/products/${popupProductSlug.value}`);
    product.value = data;
    selectedVariantId.value = product.value?.product_variants[0]?.id;
    //
  } catch (error) {
    product.value = null;
  } finally {
    productLoading.value = false;
  }
};
const isInStock = computed(() => {
  if (!product.value) return false;
  const selectedVariant = useFind(product.value.product_variants, {
    id: selectedVariantId.value,
  });
  return selectedVariant && selectedVariant.available_balance === 0
    ? false
    : true;
});

const { discountBannerText } = useDiscountBannerText(product);

const selectedVariantStock = computed(() => {
  if (!product.value) return 0;
  const selectedVariant = useFind(product.value.product_variants, {
    id: selectedVariantId.value,
  });
  return selectedVariant?.available_balance ?? 0;
});

const handleEscapeKey = (event) => {
  if (event.key === "Escape") {
    handleProductPopupClose();
  }
};

// const thumbsRef = ref(null);

// function getMainSliderRef(swiperInstance) {
//   mainSwiper.value = swiperInstance;
// }

// function getThumbSliderRef(swiperInstance) {
//   thumbsSwiper.value = swiperInstance;
//   thumbsRef.value = thumbsSwiper.value;
// }

onMounted(() => {
  window.addEventListener("keydown", handleEscapeKey);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleEscapeKey);
  // if (mainSwiper.value) {
  //   mainSwiper.value.destroy(true, true);
  // }
  // if (thumbsSwiper.value) {
  //   thumbsSwiper.value.destroy(true, true);
  // }
});

const { cart, handleAddtoCart, handleRemoveFromCart } = useCart();

const count = computed(() => {
  if (cart.value?.shopping_cart_items?.length) {
    const currentProduct = useFind(cart.value.shopping_cart_items, {
      product_id: product.value?.id,
      product_variant_id: selectedVariantId.value,
    });
    return currentProduct?.qty ?? 0;
  } else {
    return 0;
  }
});
const handleAdd = async () => {
  await handleAddtoCart(product.value, selectedVariantId.value);
};
const handleRemove = async () => {
  await handleRemoveFromCart(product.value, selectedVariantId.value);
};

const { wishlist } = useWishlist();
const isWished = computed(() => {
  return useSome(wishlist.value, { product_id: product.value?.id });
});

const translate = useTranslateField();

const videoPopup = ref(null);
const handleShowVideoPopup = (videoLink) => {
  videoPopup.value.open();
  videoPopup.value.setVideoLink(videoLink);
};

const avgRating = computed(() => getAvgRating(product.value?.product_reviews));

const getTranslatedVariantName = (variant) => {
  return translate(
    variant?.attributes[0]?.attribute_option?.name,
    variant?.attributes[0]?.attribute_option?.name_bn,
  );
};

const handleLinkClick = async (path, params) => {
  handleProductPopupClose();
  scrollToTop();
  await navigateTo({ path, query: { ...params } });
};
</script>
<template>
  <dialog
    id="return-order"
    ref="productDetailsPopupRef"
    class="modal"
    @click.self="handleProductPopupClose"
  >
    <div
      class="modal-box max-h-[80vh] max-w-[64rem] bg-white p-6 scrollbar-thin"
    >
      <button
        class="btn btn-circle btn-ghost btn-sm absolute right-1 top-1 outline-none hover:text-red-500"
        aria-label="close-popup"
        @click="handleProductPopupClose"
      >
        ✕
      </button>

      <div v-if="!productLoading && product" class="grid grid-cols-2 gap-6">
        <!-- product-images -->
        <!-- :thumbs="{ swiper: thumbsSwiper }" -->

        <div class="col-span-2 lg:col-span-1">
          <Swiper
            :modules="[SwiperThumbs]"
            :loop="true"
            class="main-swiper mb-6"
            slides-per-view="1"
            :thumbs="{ swiper: thumbsSwiper }"
            @swiper="(swiper) => (mainSwiper = swiper)"
          >
            <SwiperSlide
              v-for="image in product?.product_images_with_variant"
              :key="`${image.id}`"
              class=""
              :data-variant="image.product_variant_id"
            >
              <ImageComponent
                :src="image?.img_url || ''"
                :alt="image?.alt_text || ''"
                class="aspect-square w-full overflow-hidden rounded-2xl"
              />
            </SwiperSlide>
          </Swiper>
          <Swiper
            :slides-per-view="4"
            :space-between="16"
            class="thumb-swiper group relative"
            @swiper="(swiper) => (thumbsSwiper = swiper)"
          >
            <SwiperSlide
              v-for="image in product?.product_images_with_variant"
              :key="`${image.id}`"
              class="cursor-pointer"
              :data-variant="image.product_variant_id"
            >
              <ImageComponent
                :src="image?.thumbnail_url || ''"
                :alt="image?.alt_text || ''"
                class-name="w-full aspect-square rounded-2xl border border-stroke  md:max-w-[5.875rem]"
              />
            </SwiperSlide>
            <SwiperSlide v-if="product?.video_link" :key="`video`">
              <div
                class="relative aspect-square w-full cursor-pointer overflow-hidden rounded-2xl border border-stroke md:max-w-[5.875rem]"
                @click="() => handleShowVideoPopup(product?.video_link)"
              >
                <div class="absolute inset-0 bg-white opacity-40" />
                <ImageComponent
                  :src="product?.product_images_with_variant[0]?.img_url ?? ''"
                  :alt="`${product?.name} Video` ?? ''"
                  class-name="w-full aspect-square rounded-2xl border border-stroke  md:max-w-[5.875rem]"
                />
                <NuxtIcon
                  name="play"
                  class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform text-[2rem] text-black md:text-[3.5rem]"
                />
              </div>
            </SwiperSlide>
            <button
              v-if="thumbsSwiper?.params?.slidesPerView"
              aria-label="Previous"
              class="absolute left-4 top-1/2 z-[2] -translate-y-1/2 opacity-0 transition group-hover:opacity-100"
              @click="() => thumbsSwiper.slidePrev()"
            >
              <img
                width="24"
                height="24"
                src="~/assets/icons/circle-left.svg"
                class="h-6 w-6"
                alt="previous"
              />
            </button>
            <button
              v-if="thumbsSwiper?.params?.slidesPerView"
              aria-label="Next"
              class="absolute right-4 top-1/2 z-[2] -translate-y-1/2 opacity-0 transition group-hover:opacity-100"
              @click="() => thumbsSwiper.slideNext()"
            >
              <img
                width="24"
                height="24"
                src="~/assets/icons/circle-right.svg"
                class="h-6 w-6"
                alt="next"
              />
            </button>
          </Swiper>
        </div>
        <!-- product info -->
        <div
          class="col-span-2 self-start rounded-2xl border border-stroke bg-white p-6 lg:col-span-1"
        >
          <h1 class="mb-3 text-xl font-medium">
            {{ translate(product.name, product.name_bn) }}
          </h1>
          <div
            v-if="
              product.unit_value &&
              product.is_unit_visible &&
              Number(product.unit_value) > 0
            "
            class="mb-3 text-grey"
          >
            ({{
              getProductUnitText(
                $n(
                  Number(product.unit_value),
                  hasDecimals(product?.unit_value) ? "decimal" : "integer",
                ),
                translate(product?.unit?.name, product?.unit?.name_bn),
              )
            }})
          </div>
          <div class="mb-3 flex">
            <NuxtIcon
              v-for="x in avgRating"
              :key="`${x}`"
              name="kid_star_fill"
              class="text-24 text-gold"
            />
            <NuxtIcon
              v-for="x in 5 - avgRating"
              :key="`${x}`"
              name="kid_star"
              class="text-24 text-gold"
            />
            <div class="ms-2 text-grey">
              ({{ $n(avgRating, "integer") }} {{ $t("ratings") }})
            </div>
          </div>
          <p class="mb-3 text-lg">
            <span class="font-medium text-success">
              ৳{{ $n(Number(product?.selling_price, "decimal")) }}
            </span>
            <span
              v-if="product.discount_type"
              class="ms-1 font-light text-grey line-through"
            >
              ৳{{ $n(Number(product.mrp, "decimal")) }}
            </span>
          </p>
          <p v-if="discountBannerText" class="mb-3 text-success">
            {{ discountBannerText }}
          </p>
          <button
            v-if="product?.app_selling_price"
            class="mb-4 flex items-center rounded-full bg-secondary px-4 py-2 text-sm text-white"
          >
            <NuxtIcon name="app_promo" class="me-2 text-24" />
            <span class="me-2">
              App Price: ৳
              {{ $n(Number(product?.app_selling_price), "decimal") }}
            </span>
            <span v-if="product.discount_type" class="line-through">
              ৳ {{ product?.selling_price }}
            </span>
          </button>

          <div class="mb-4">{{ $t("Choose Variants") }}:</div>
          <div
            v-if="product.product_variants?.length"
            class="mb-4 grid cursor-pointer grid-cols-5 gap-4"
          >
            <div
              v-for="variant in product.product_variants"
              :key="`${variant.id}`"
            >
              <div
                :for="`${variant.id}`"
                class="tooltip"
                :data-tip="getTranslatedVariantName(variant)"
              >
                <input
                  :id="variant.id"
                  v-model="selectedVariantId"
                  :name="product.id"
                  type="radio"
                  :value="variant.id"
                  class="hidden"
                />
                <label :for="`${variant.id}`" class="cursor-pointer">
                  <ImageComponent
                    :key="`${variant.id}`"
                    :src="variant.variant_images[0]?.url || '/placeholder.png'"
                    :alt="variant.variant_images[0]?.alt_text || 'N/A'"
                    class-name="w-full aspect-square rounded-2xl border"
                    :class="
                      variant?.id === selectedVariantId
                        ? 'border-primary'
                        : 'border-stroke'
                    "
                    @click="() => gotoVariant(variant.id, mainSwiper)"
                  />
                </label>
              </div>
            </div>
          </div>

          <div
            v-if="isInStock"
            class="mb-4 inline-block rounded-full bg-success px-4 py-2 text-white"
          >
            {{ $t("In Stock") }}

            <span v-if="product.is_stock_visible">
              ({{ $n(Number(selectedVariantStock), "integer") }})
            </span>
          </div>
          <div
            v-else
            class="mb-4 inline-block rounded-full bg-secondary px-4 py-2 text-white"
          >
            {{ $t("Sold out") }}
          </div>
          <!-- product actions -->
          <div class="mb-4 flex flex-col gap-3 sm:flex-row">
            <div v-if="isInStock" class="flex-1">
              <button
                v-if="count === 0"
                class="inline-flex w-full flex-1 items-center justify-center gap-3 rounded-full border-0 bg-primary p-3 text-center font-semibold text-white"
                @click="handleAdd"
              >
                <NuxtIcon name="shopping_cart" class="text-24 transition" />
                <div>{{ $t("Add to cart") }}</div>
              </button>
              <div
                v-else
                class="flex grow items-center justify-between gap-3 rounded-full bg-primary p-3 px-6 text-center font-semibold text-white"
              >
                <button class="inline-flex" @click="handleRemove">
                  <NuxtIcon name="remove" class="text-24" />
                </button>
                <div class="w-1/2">{{ $n(count, "integer") }}</div>
                <button class="inline-flex" @click="handleAdd">
                  <NuxtIcon name="add" class="text-24" />
                </button>
              </div>
            </div>
            <div v-else class="flex-1">
              <button
                class="inline-flex w-full items-center justify-center gap-3 rounded-full border-0 bg-secondary p-3 text-center font-semibold text-white"
                @click="() => requestProduct(product.id, selectedVariantId)"
              >
                <NuxtIcon name="hourglass_empty" class="text-24 transition" />
                <div>{{ $t("Request Product") }}</div>
              </button>
            </div>
            <div class="flex-1">
              <button
                class="inline-flex w-full flex-1 items-center justify-center gap-2 rounded-full border border-primary bg-white p-3 transition ease-in-out hover:bg-primary hover:text-white"
                @click="() => handleWish(product.id, isWished)"
              >
                <NuxtIcon
                  :name="isWished ? `favorite_fill` : `favorite`"
                  class="text-24"
                  :class="{ 'text-red-500': isWished }"
                />
                <span>{{ $t(isWished ? "Wishlisted" : "Wishlist") }}</span>
              </button>
            </div>
          </div>

          <div class="mb-4">
            {{ $t("Short Description") }}:
            <!-- eslint-disable-next-line vue/no-v-html -->
            <div class="rich-text" v-html="product?.short_desc" />
          </div>
          <div v-if="product?.brand" class="mb-4">
            {{ $t("Brand") }}:
            <span
              class="cursor-pointer"
              @click="
                handleLinkClick('/products', { brand: product.brand.slug })
              "
            >
              <span class="text-primary">
                {{ translate(product.brand.name, product.brand.name_bn) }}
              </span>
            </span>
          </div>
          <div v-if="product.sku" class="mb-4">SKU: {{ product.sku }}</div>
          <div
            v-if="product.product_tags?.length"
            class="mb-4 flex flex-wrap items-start gap-2 sm:flex-row sm:items-center"
          >
            <span> {{ $t("Tags") }}: </span>
            <NuxtLink
              v-for="tag in product.product_tags"
              :key="`${tag.id}`"
              class="cursor-pointer rounded-full bg-[#f4f4f4] px-4 py-2"
              @click.prevent="handleLinkClick(`/products`, { tag: tag?.slug })"
            >
              {{ translate(tag?.name, tag?.name_bn) }}
            </NuxtLink>
          </div>
          <!-- TODO: check docs https://nuxt.com/modules/nuxt-social-share#%EF%B8%8F-supported-networks -->
          <div class="flex gap-2 text-primary">
            {{ $t("Share") }}:
            <SocialShareCustom />
          </div>
        </div>
      </div>
      <div v-else>
        <LoadingProductDetails />
      </div>
    </div>
  </dialog>
  <VideoPopup ref="videoPopup" />
</template>
<style scoped>
/* .modal::backdrop {
  background-color: transparent;
} */
</style>
