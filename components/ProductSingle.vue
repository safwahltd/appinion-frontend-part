<script setup>
const { className, product, productSize } = defineProps({
  className: {
    type: String,
    default: "",
  },
  product: {
    type: Object,
    required: true,
  },
  productSize: {
    type: String,
    default: "",
  },
});

const discountText = {
  "save-percentage": `Save {x}%`,
  "save-tk": "Save Tk {x}",
  "discount-percentage": "{x}% OFF",
  "discount-tk": "{x} Tk OFF",
};

const { discountBannerText } = useDiscountBannerText(product);

const showProductPopup = useState("showProductPopup", () => false);
const popupProductSlug = useState("popupProductSlug", () => null);
const handleOpenPopup = () => {
  showProductPopup.value = true;
  popupProductSlug.value = product.slug;
};

const { cart, handleAddtoCart, handleRemoveFromCart } = useCart();

const handleAdd = async () => {
  if (product?.variants?.length > 1) {
    handleOpenPopup();
  } else {
    await handleAddtoCart(product, product.variants[0].id);
  }
};

const count = computed(() => {
  if (product?.variants?.length === 1) {
    if (cart.value?.shopping_cart_items?.length) {
      const currentProduct = useFind(cart.value.shopping_cart_items, {
        product_id: product?.id,
        product_variant_id: product.variants[0].id,
      });
      return currentProduct?.qty ?? 0;
    } else {
      return 0;
    }
  } else {
    return 0;
  }
});

// const count = ref(0);
const handleRemove = async () => {
  if (product?.variants?.length > 1) {
    handleOpenPopup();
  } else {
    await handleRemoveFromCart(product, product.variants[0].id);
  }
};

const { wishlist } = useWishlist();

const isWished = computed(() => {
  return useSome(wishlist.value, { product_id: product?.id });
});

const translate = useTranslateField();
</script>
<template>
  <div
    v-if="product"
    :title="translate(product.name, product.name_bn)"
    class="flex flex-col bg-white"
    :class="
      twMerge(
        `product relative min-h-[25rem] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#EFEEF8] hover:border-primary sm:min-h-[29.375rem] sm:w-[292px] md:min-h-[32rem]`,
        className,
      )
    "
    @click="navigateTo(`/products/${product.slug}`)"
  >
    <!-- product actions -->
    <div class="relative w-full">
      <ImageComponent
        width="292"
        height="292"
        class="aspect-square w-full object-cover"
        :alt="product?.alt_text ?? product?.name"
        :src="product?.thumbnail_img_url"
      />
      <div
        v-if="product?.stock_status"
        class="product-action absolute bottom-4 left-0 right-0 mx-4 hidden xl:flex"
      >
        <ClientOnly>
          <button
            v-if="count === 0"
            class="inline-flex w-full items-center justify-center gap-3 rounded-full border-0 bg-primary py-2 text-center font-semibold text-white"
            @click.stop="handleAdd"
          >
            <NuxtIcon name="shopping_cart" class="text-24 transition" />
            <div :class="[productSize === 'sm' ? 'text-sm' : '']">
              {{ $t("Add to cart") }}
            </div>
          </button>
          <div
            v-else
            class="flex grow items-center justify-between gap-3 rounded-full bg-primary px-6 py-2 text-center font-semibold text-white"
          >
            <button class="inline-flex">
              <NuxtIcon
                name="remove"
                :class="[productSize === 'sm' ? 'text-base' : 'text-24']"
                @click.stop="handleRemove"
              />
            </button>
            <div class="w-1/2">{{ count }}</div>
            <button class="inline-flex">
              <NuxtIcon
                name="add"
                :class="[productSize === 'sm' ? 'text-base' : 'text-24']"
                @click.stop="handleAdd"
              />
            </button>
          </div>
          <template #fallback>
            <button
              class="inline-flex w-full items-center justify-center gap-3 rounded-full border-0 bg-primary py-2 text-center font-semibold text-white"
              @click.stop="handleAdd"
            >
              <NuxtIcon name="shopping_cart" class="text-24 transition" />
              <div :class="[productSize === 'sm' ? 'text-sm' : '']">
                {{ $t("Add to cart") }}
              </div>
            </button>
          </template>
        </ClientOnly>
      </div>
      <div
        v-else
        class="product-action absolute bottom-4 left-0 right-0 mx-4 flex"
      >
        <div
          class="inline-flex w-full items-center justify-center gap-3 rounded-full border-0 bg-secondary py-2 text-center font-semibold text-white"
          @click.stop="() => requestProduct(product.id)"
        >
          <NuxtIcon
            name="hourglass_empty"
            class="transition"
            :class="[productSize === 'sm' ? 'text-base' : 'text-24']"
          />
          <div :class="[productSize === 'sm' ? 'text-sm' : '']">
            {{ $t("Request Product") }}
          </div>
        </div>
      </div>
      <div
        v-if="product.stock_status"
        class="prespective-custom absolute top-4 h-[1.75rem] w-[6.5rem] sm:w-[10rem]"
      >
        <div
          class="relative h-full w-full transition-transform transform-style-preserve-3d"
          :class="{
            'animate-flip': discountBannerText && product.is_free_delivery,
          }"
        >
          <div
            v-if="product.is_free_delivery"
            class="absolute flex h-full w-full items-center justify-center rounded-r-[.25rem] bg-[#F3FFF1] px-2 text-sm text-success backface-hidden sm:px-4 sm:text-base"
          >
            {{ $t("Free Delivery") }}
          </div>
          <div
            v-if="discountBannerText"
            class="absolute flex h-full w-full items-center justify-center rounded-r-[.25rem] bg-[#F3FFF1] px-2 text-sm text-success backface-hidden sm:px-4 sm:text-base"
            :class="{
              'rotate-x-180': discountBannerText && product.is_free_delivery,
            }"
          >
            {{ discountBannerText }}
          </div>
        </div>
      </div>
      <div
        v-else
        class="absolute top-4 flex h-[1.75rem] items-center justify-center rounded-r-[.25rem] bg-[#FFEDE5] px-2 text-sm text-secondary sm:px-4 sm:text-base"
      >
        {{ $t("Sold out") }}
      </div>
    </div>

    <div
      class="product-action absolute right-3 top-4 hidden flex-col gap-[0.625rem] xl:flex"
    >
      <button
        aria-label="Add to wishlist"
        class="flex h-10 w-10 items-center justify-center rounded-lg text-white"
        :class="product.stock_status ? 'bg-primary' : 'bg-secondary'"
        @click.stop="() => handleWish(product.id, isWished)"
      >
        <NuxtIcon
          v-if="isWished"
          name="favorite_fill"
          :class="[productSize === 'sm' ? 'text-base' : 'text-24']"
        />
        <NuxtIcon
          v-else
          name="favorite"
          :class="[productSize === 'sm' ? 'text-base' : 'text-24']"
        />
      </button>
      <button
        aria-label="View Product Details"
        class="flex h-10 w-10 items-center justify-center rounded-lg text-white"
        :class="product.stock_status ? 'bg-primary' : 'bg-secondary'"
        @click.stop="handleOpenPopup"
      >
        <NuxtIcon
          name="visibility"
          role="button"
          aria-label="View Product Details"
          :class="[productSize === 'sm' ? 'text-base' : 'text-24']"
        />
      </button>
    </div>
    <!-- product info -->
    <div class="px-2 py-3 text-center sm:px-4 sm:py-6">
      <h3 class="max-lines-2 mb-2 text-sm font-medium sm:text-base">
        <NuxtLink :to="`/products/${product.slug}`">
          {{ translate(product.name, product.name_bn) }}
        </NuxtLink>
      </h3>
      <div
        v-if="
          product.unit_value &&
          product.is_unit_visible &&
          Number(product.unit_value) > 0
        "
        class="mb-2 text-xs text-[#A0A0A0] sm:text-sm"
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
      <div
        class="mb-2 flex flex-col items-center justify-center gap-1 text-sm sm:flex-row sm:gap-2 sm:text-base"
      >
        <span class="text-success">
          ৳{{ $n(Number(product?.selling_price ?? 0), "decimal") }}
        </span>
        <span v-if="product.discount_type" class="text-[#A0A0A0] line-through">
          ৳{{ $n(Number(product?.mrp ?? 0), "decimal") }}
        </span>
      </div>
      <div
        v-if="product?.app_selling_price"
        class="text-sm text-secondary sm:text-base"
      >
        {{ $t("App Price") }}: ৳{{
          $n(Number(product?.app_selling_price), "decimal")
        }}
      </div>
    </div>

    <!-- mobile buttons -->
    <div v-if="product.stock_status" class="mt-auto flex xl:hidden">
      <ClientOnly>
        <button
          v-if="count === 0"
          aria-label="Add to cart mobile"
          class="inline-flex w-full items-center justify-center gap-3 border-0 bg-primary py-2 text-center text-xs font-semibold text-white sm:text-base"
          @click.stop="handleAdd"
        >
          <NuxtIcon
            name="shopping_cart"
            class="text-base transition sm:text-24"
          />
          <div>{{ $t("Add to cart") }}</div>
        </button>
        <div
          v-else
          class="flex grow items-center justify-between gap-3 bg-primary px-6 py-2 text-center text-sm font-semibold text-white sm:text-base"
        >
          <button aria-label="Remove from cart" class="inline-flex">
            <NuxtIcon
              name="remove"
              class="text-base transition sm:text-24"
              @click.stop="handleRemove"
            />
          </button>
          <div class="w-1/2">{{ $n(count, "integer") }}</div>
          <button aria-label="Add to cart" class="inline-flex">
            <NuxtIcon
              name="add"
              class="text-base transition sm:text-24"
              @click.stop="handleAdd"
            />
          </button>
        </div>
        <template #fallback>
          <button
            aria-label="Add to cart mobile"
            class="inline-flex w-full items-center justify-center gap-3 border-0 bg-primary py-2 text-center text-xs font-semibold text-white sm:text-base"
            @click.stop="handleAdd"
          >
            <NuxtIcon
              name="shopping_cart"
              class="text-base transition sm:text-24"
            />
            <div>{{ $t("Add to cart") }}</div>
          </button>
        </template>
      </ClientOnly>
    </div>
    <div v-else class="mt-auto flex xl:hidden">
      <div
        class="inline-flex w-full items-center justify-center gap-1 border-0 bg-secondary py-2 text-center text-xs font-semibold text-white sm:gap-3 sm:text-base"
        @click.stop="() => requestProduct(product.id)"
      >
        <NuxtIcon
          name="hourglass_empty"
          class="text-base transition sm:text-24"
        />
        <div>{{ $t("Request Product") }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-action {
  opacity: 0;
  transform: scale(0.2);
  transition:
    opacity 0.2s ease-in-out,
    transform 0.1s ease-in-out;
}

@media only screen and (min-width: 1280px) {
  .product:hover .product-action {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
