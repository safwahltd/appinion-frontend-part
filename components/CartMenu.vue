<script setup>
const props = defineProps({
  cartOpen: {
    type: Boolean,
  },
  totalPrice: {
    type: Number,
    default: 0,
  },
  totalItems: {
    type: Number,
    default: 0,
  },
});

const emit = defineEmits(["cartClose"]);

const handleCartClose = () => {
  emit("cartClose");
};

const {
  cart,
  handleAddtoCart,
  handleRemoveFromCart,
  handleDeleteFromCart,
  trackViewCart,
} = useCart();

// const cartId = useCookie("cartId");
// await fetchCartOnServer(cartId.value);

// Track view_cart when cart menu is opened
watch(
  () => props.cartOpen,
  (isOpen) => {
    if (isOpen && cart.value?.shopping_cart_items?.length) {

      trackViewCart();
    }
  },
  { immediate: false },
);

const translate = useTranslateField();
</script>

<template>
  <div
    class="fixed inset-0 z-[999] bg-black bg-opacity-60"
    :class="[
      props.cartOpen
        ? 'translate-x-0 ease-in-out'
        : 'translate-x-full ease-in-out',
    ]"
    @click.self="handleCartClose"
  >
    <div
      class="ms-auto h-[100dvh] max-w-[100vw] overflow-y-auto bg-white transition sm:w-[25rem]"
      :class="[
        props.cartOpen
          ? 'translate-x-0 ease-in-out'
          : 'translate-x-full ease-in-out',
      ]"
    >
      <div
        class="mb-6 flex items-center bg-primary p-4 text-lg font-medium text-white"
      >
        <NuxtIcon
          name="close"
          class="me-auto cursor-pointer text-24"
          role="button"
          aria-label="close cart"
          @click="handleCartClose"
        />
        <NuxtIcon name="shopping_cart" class="text-24" />
        <span class="me-auto">
          ({{ $n(Number(props.totalItems), "integer") }} {{ $t("Items") }})
        </span>
      </div>
      <div
        v-if="cart && cart?.shopping_cart_items?.length"
        class="scrollbar-thumb-rounded max-h-[80dvh] overflow-y-auto shadow scrollbar-thin scrollbar-thumb-gray-500 hover:scrollbar-thumb-gray-700"
      >
        <div
          v-for="product in cart.shopping_cart_items"
          :key="`${product.product_id}-${product.product_variant_id}`"
          class="mx-4 mb-8 flex items-start gap-2"
        >
          <NuxtLink :to="`/products/${product?.slug}`">
            <ImageComponent
              width="80"
              height="80"
              :src="product?.thumbnail_img_url"
              :alt="product?.name"
              class="aspect-square max-w-20 rounded-md"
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
                    handleDeleteFromCart(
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
                      hasDecimals(product?.unit_value) ? "decimal" : "integer",
                    ),
                    translate(product?.unit?.name, product?.unit?.name_bn),
                  )
                }})
              </div>
              <div class="ms-auto">
                {{ $n(Number(product?.qty), "integer") }}X ৳{{
                  $n(Number(product?.selling_price), "decimal")
                }}
              </div>
            </div>
            <div class="flex justify-between">
              <div
                class="flex h-[40px] w-[140px] items-center justify-between rounded-full bg-primary p-2 text-white"
              >
                <button
                  role="button"
                  class="flex h-10 w-12 items-center justify-center disabled:cursor-not-allowed disabled:opacity-50"
                  aria-label="remove item from cart"
                  :disabled="product?.qty <= 1"
                  @click="
                    () =>
                      handleRemoveFromCart(product, product.product_variant_id)
                  "
                >
                  <NuxtIcon
                    name="remove"
                    aria-label="remove item from cart text-[1.25rem]"
                  />
                </button>
                <div class="flex h-10 w-11 items-center justify-center">
                  {{ $n(Number(product?.qty), "integer") }}
                </div>
                <button
                  class="flex h-10 w-12 items-center justify-center"
                  role="button"
                  aria-label="add item to cart"
                  @click="
                    () => handleAddtoCart(product, product.product_variant_id)
                  "
                >
                  <NuxtIcon name="add" class="text-[1.25rem]" />
                </button>
              </div>
              <div class="font-semibold text-success">
                ৳{{
                  $n(
                    Number(product?.qty) * Number(product?.selling_price),
                    "decimal",
                  )
                }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="mx-4 text-center">
        <div class="flex h-[50dvh] flex-col items-center justify-center">
          <NuxtIcon name="shopping_cart" class="mb-4 text-3xl" />
          <div class="mb-4 text-lg font-medium text-primary">
            {{ $t("Your cart is empty") }}
          </div>
          <p class="mb-8 text-sm">
            Continue your shopping spree on our homepage. Happy hunting for more
            fabulous treasures!
          </p>
          <NuxtLink
            to="/"
            class="btn rounded-lg bg-primary text-white hover:bg-primary hover:text-white"
            @click="handleCartClose"
          >
            Continue Shopping
          </NuxtLink>
        </div>
      </div>

      <NuxtLink
        v-if="cart && cart?.shopping_cart_items?.length"
        to="/checkout"
        class="absolute bottom-6 left-0 right-0 mx-4 flex items-center gap-2 rounded-full bg-success px-6 py-3 text-white"
      >
        <NuxtIcon name="receipt_long" class="text-24" />
        <span class="font-semibold">{{ $t("Continue Checkout") }}</span>
        <span class="ms-auto"> ৳{{ $n(props.totalPrice, "decimal") }} </span>
      </NuxtLink>
    </div>
  </div>
</template>
