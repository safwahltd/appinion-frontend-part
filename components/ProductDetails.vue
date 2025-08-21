<script setup>
const { slug } = defineProps({
  slug: {
    type: String,
    required: true,
  },
});

// Remove injection of impression data since we'll track separately in each component

const activeTab = ref("desc");

const mainSwiper = ref(null);
const thumbsSwiper = ref(null);

const { data } = await useServerFetch(`/products/${slug}`);
const product = computed(() => data.value?.data ?? null);
const productCategory = computed(() => {
  return product.value?.categories?.length ? product.value.categories[0] : null;
});
const selectedVariantId = ref(product.value?.product_variants[0]?.id ?? null);
const selectedVariantStock = computed(() => {
  if (!product.value) return 0;
  const selectedVariant = useFind(product.value.product_variants, {
    id: selectedVariantId.value,
  });
  return selectedVariant?.available_balance ?? 0;
});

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

const { wishlist, fetchWishlist } = useWishlist();

await fetchWishlist();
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
const settings = useSettings();
useSeoMeta({
  title: product?.value?.meta_title ?? product?.value?.name,
  ogTitle: product?.value?.meta_title ?? product?.value?.name,
  description:
    product?.value?.meta_desc ??
    settings?.value?.seo_settings?.meta_description,
  ogDescription:
    product?.value?.meta_desc ??
    settings?.value?.seo_settings?.meta_description,
  "og:image:width": "1200",
  "og:image:height": "630",
  ogImage: product.value?.product_images_with_variant[0]?.img_url,
  "og:image:alt": product?.value?.meta_title ?? product?.value?.name,
});

// Get the tracking function from the plugin
const { $gtag } = useNuxtApp();

onMounted(() => {
  watch(
    product,
    (newProduct) => {
      // Track view_item event for the main product only
      if (newProduct && $gtag && typeof $gtag === "function") {
        $gtag("view_item", {
          currency: "BDT",
          value: parseFloat(newProduct.selling_price || 0),
          items: [
            {
              item_id: getProductId(newProduct),
              item_name: newProduct.name,
              item_category: newProduct.categories?.[0]?.name ?? "",
              item_category2: newProduct.categories?.[1]?.name ?? "",
              item_category3: newProduct.categories?.[2]?.name ?? "",
              item_category4: newProduct.categories?.[3]?.name ?? "",
              item_category5: newProduct.categories?.[4]?.name ?? "",
              item_brand: newProduct.brand?.name || "",
              price: parseFloat(newProduct.selling_price || 0),
              item_variant:
                getProductVariantName(newProduct, selectedVariantId.value) ||
                "",
              quantity: 1,
              // Custom parameters for additional data
              custom_stock_status: newProduct.stock_status,
              custom_rating: avgRating.value ? avgRating.value.toString() : "",
              custom_review_count:
                newProduct.product_reviews?.length?.toString() || "0",
              custom_tags:
                newProduct.product_tags?.map((tag) => tag.name).join(",") || "",
              custom_unit: newProduct.unit?.name || "",
              custom_unit_value: newProduct.unit_value?.toString() || "",
              custom_product_id: getProductId(newProduct),
              custom_variant_id: selectedVariantId.value,
            },
          ],
        });
      }
    },
    { immediate: true },
  );
});
</script>
<template>
  <template v-if="useSize(product)">
    <div
      class="col-span-12 mb-2 flex flex-wrap items-center gap-2 rounded-2xl border border-stroke bg-white px-6 py-4"
    >
      <NuxtLink
        to="/"
        class="flex items-center font-semibold text-primary hover:underline"
      >
        <NuxtIcon name="home" class="me-2 text-[1.25rem]" />
        {{ $t("Home") }}
      </NuxtLink>
      <NuxtIcon name="chevron_right" class="text-base" />
      <NuxtLink
        :to="{
          path: '/products',
          query: { category: productCategory.slug },
        }"
        class="hover:underline"
      >
        {{ translate(productCategory.name, productCategory.name_bn) }}
      </NuxtLink>
      <NuxtIcon name="chevron_right" class="text-base" />
      <span>
        {{ translate(product?.name, product?.name_bn) }}
      </span>
    </div>
    <div class="col-span-12 grid grid-cols-9 gap-6 lg:col-span-9">
      <div class="col-span-9 self-start md:col-span-4">
        <Swiper
          :modules="[SwiperThumbs]"
          :loop="true"
          :thumbs="{ swiper: thumbsSwiper }"
          class="main-swiper static"
          @swiper="(swiper) => (mainSwiper = swiper)"
        >
          <SwiperSlide
            v-for="image in product?.product_images_with_variant"
            :key="`${image.id}`"
            class="static md:max-w-[26.5rem]"
            :data-variant="image.product_variant_id ?? 'N/A'"
          >
            <ImageZoom
              :image-src="image?.img_url || ''"
              :image-high-src="image?.img_url || ''"
              :alt-text="image?.alt_text || product?.name"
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
              width="94"
              height="94"
              :src="image?.thumbnail_url || ''"
              :alt="image?.alt_text || product?.name"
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
                width="94"
                height="94"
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
      <div
        class="relative col-span-9 self-start rounded-2xl border border-stroke bg-white p-6 md:col-span-5"
      >
        <!-- zoomed image will be here -->
        <div id="teleports" />
        <h1 class="mb-3 text-xl font-medium">
          {{ translate(product?.name, product?.name_bn) }}
        </h1>
        <div
          v-if="
            product?.unit_value &&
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
            v-for="n in avgRating"
            :key="`${n}`"
            name="kid_star_fill"
            class="text-base text-gold"
          />
          <NuxtIcon
            v-for="n in 5 - avgRating"
            :key="`${n}`"
            name="kid_star"
            class="text-base text-gold"
          />
          <div class="ms-2 text-grey">
            ({{ $n(avgRating, "integer") }} {{ $t("ratings") }})
          </div>
        </div>
        <p class="mb-3 text-lg">
          <span class="font-medium text-success">
            ৳{{ $n(Number(product?.selling_price), "decimal") }}
          </span>
          <span
            v-if="product.discount_type"
            class="ms-1 font-light text-grey line-through"
          >
            ৳{{ $n(Number(product.mrp), "decimal") }}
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
            {{ $t("App Price") }}: ৳
            {{ $n(Number(product?.app_selling_price), "decimal") }}
          </span>
          <span v-if="product.discount_type" class="line-through">
            ৳ {{ $n(Number(product?.selling_price), "decimal") }}
          </span>
        </button>

        <div v-if="product?.product_variants?.length" class="mb-4">
          {{ $t("Choose Variants") }}:
        </div>
        <div
          v-if="product?.product_variants?.length"
          class="mb-4 grid cursor-pointer grid-cols-5 gap-4"
        >
          <div
            v-for="variant in product?.product_variants"
            :key="`${variant.id}`"
          >
            <div class="tooltip" :data-tip="getTranslatedVariantName(variant)">
              <input
                :id="variant.id"
                v-model="selectedVariantId"
                :name="product.id"
                type="radio"
                :value="variant.id"
                class="hidden"
              />
              <label class="cursor-pointer" :for="`${variant.id}`">
                <ImageComponent
                  width="84"
                  height="84"
                  :src="variant.variant_images[0]?.url || '/placeholder.png'"
                  :alt="
                    variant.variant_images[0]?.alt_text ??
                    variant?.attributes[0]?.attribute_option?.name
                  "
                  class-name="w-full aspect-square rounded-2xl border "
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
        <ClientOnly>
          <div class="mb-4 flex flex-col gap-3 sm:flex-row">
            <div v-if="isInStock" class="flex-1">
              <button
                v-if="count === 0"
                class="inline-flex w-full flex-1 items-center justify-center gap-3 rounded-full border-0 bg-primary p-3 text-center font-semibold text-white"
                @click="() => handleAddtoCart(product, selectedVariantId)"
              >
                <NuxtIcon name="shopping_cart" class="text-24 transition" />
                <div>{{ $t("Add to cart") }}</div>
              </button>
              <div
                v-else
                class="flex grow items-center justify-between gap-3 rounded-full bg-primary p-3 px-6 text-center font-semibold text-white"
              >
                <button class="inline-flex">
                  <NuxtIcon
                    name="remove"
                    class="text-24"
                    @click="
                      () => handleRemoveFromCart(product, selectedVariantId)
                    "
                  />
                </button>
                <div class="w-1/2">{{ $n(Number(count), "integer") }}</div>
                <button class="inline-flex">
                  <NuxtIcon
                    name="add"
                    class="text-24"
                    @click="() => handleAddtoCart(product, selectedVariantId)"
                  />
                </button>
              </div>
            </div>
            <div v-else class="flex-1">
              <button
                class="inline-flex w-full items-center justify-center gap-3 rounded-full border-0 bg-[#E86225] p-3 text-center font-semibold text-white"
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
                <span v-if="isWished">{{ $t("Wishlisted") }}</span>
                <span v-else>{{ $t("Wishlist") }}</span>
              </button>
            </div>
          </div>
        </ClientOnly>

        <div class="mb-4">
          <!-- {{ $t("Short Description") }}: -->
          <!--  eslint-disable-next-line vue/no-v-html -->
          <div class="rich-text" v-html="product.short_desc" />
        </div>

        <div class="mb-4">
          {{ $t("Brand") }}:
          <NuxtLink
            :to="{ path: '/products', query: { brand: product?.brand?.slug } }"
          >
            <span class="text-primary">
              {{ translate(product?.brand?.name, product?.brand?.name_bn) }}
            </span>
          </NuxtLink>
        </div>
        <div class="mb-4">SKU: {{ product?.sku }}</div>
        <div
          v-if="product?.product_tags?.length"
          class="mb-4 flex flex-wrap items-start gap-2 sm:flex-row sm:items-center"
        >
          <span> {{ $t("Tags") }}: </span>
          <NuxtLink
            v-for="tag in product.product_tags"
            :key="`${tag.id}`"
            :to="{ path: '/products', query: { tag: tag?.slug } }"
            class="rounded-full bg-[#f4f4f4] px-4 py-2"
          >
            {{ translate(tag?.name, tag?.name_bn) }}
          </NuxtLink>
        </div>
        <div class="flex gap-2 text-primary">
          {{ $t("Share") }}:
          <SocialShare
            v-for="network in ['facebook', 'twitter', 'linkedin', 'email']"
            :key="network"
            :network="network"
            :styled="false"
            :label="false"
            class="rounded-none p-4"
            :title="product.name"
            :hashtags="product?.product_tags.map((tag) => tag.slug).join(',')"
          >
            <template #icon>
              <NuxtIcon :name="`${network}`" class="text-24" />
            </template>
          </SocialShare>
        </div>
      </div>
      <div class="col-span-9">
        <div class="mb-4 flex gap-4">
          <div
            class="rounded-full px-6 py-3 text-sm font-medium transition-colors sm:text-lg"
            :class="[
              activeTab === 'desc'
                ? 'bg-primary text-white'
                : 'bg-white text-body',
            ]"
            role="button"
            aria-label="show description"
            @click="activeTab = 'desc'"
          >
            {{ $t("Description") }}
          </div>
          <div
            class="rounded-full px-6 py-3 text-sm font-medium transition-colors sm:text-lg"
            :class="[
              activeTab === 'rating'
                ? 'bg-primary text-white'
                : 'bg-white text-body',
            ]"
            role="button"
            aria-label="show rating and review"
            @click="activeTab = 'rating'"
          >
            {{ $t("Rating & Review") }}
          </div>
        </div>
        <div v-show="activeTab === 'desc'" class="rounded-2xl bg-white p-10">
          <!-- eslint-disable-next-line vue/no-v-html -->
          <div class="rich-text" v-html="product.long_desc" />
        </div>
        <div v-show="activeTab === 'rating'">
          <div
            v-for="review in product.product_reviews"
            :key="`${review.id}`"
            class="mb-6 overflow-hidden rounded-2xl bg-white p-10"
          >
            <div class="flex flex-col items-start gap-4 sm:flex-row">
              <ImageComponent
                width="80"
                height="80"
                :src="review?.customer?.photo_url"
                :alt="review?.customer?.name"
                class-name="max-w-[5rem] aspect-square shrink-0"
              />
              <div>
                <div class="mb-2 flex gap-1">
                  <NuxtIcon
                    v-for="rating in review?.rating"
                    :key="`${rating}`"
                    name="kid_star_fill"
                    class="text-24 text-gold"
                  />
                  <NuxtIcon
                    v-for="rating in 5 - review?.rating"
                    :key="`${rating}`"
                    name="kid_star"
                    class="text-24 text-gold"
                  />
                </div>
                <div class="mb-2">
                  {{ review?.note }}
                </div>
                <h5 class="font-semibold text-secondary">
                  {{ review?.customer?.name }}
                </h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>

  <!-- <div class="col-span-12 min-h-screen lg:col-span-8">
    <NotFound text="No Product Found" />
  </div> -->
  <VideoPopup ref="videoPopup" />
</template>
