<script setup>
// const locale = useState("locale", () => "en");
const { locale, setLocale } = useI18n();
const lang = useCookie("lang");

if (lang.value) {
  setLocale(lang.value);
}

watch(locale, (newValue) => {
  lang.value = newValue;

  // change font globally
  if (newValue === "bn") {
    document?.body.classList.remove("font-inter");
    document?.body.classList.add("font-nsb");
    document.documentElement.setAttribute("lang", "bn");
  } else {
    document?.body.classList.remove("font-nsb");
    document?.body.classList.add("font-inter");
    document.documentElement.setAttribute("lang", "en");
  }
});

const cartOpen = ref(false);
const menuOpen = ref(false);
const categoriesOpen = ref(false);

const route = useRoute();
watch(
  () => route.path,
  () => {
    cartOpen.value = false;
    menuOpen.value = false;
    categoriesOpen.value = false;
  },
  { deep: true, immediate: true },
);

const translate = useTranslateField();
// const { data } = await useServerFetch("/header-footer-settings/header_setup");
// const headerConfig = computed(() => {
//   return data.value?.data.reduce((acc, item) => {
//     acc[item.name] = item.payload;
//     return acc;
//   }, {});
// });

// const { data: websiteConfigs } = await useServerFetch("/website-configs");
const settings = useSettings();
// settings.value = websiteConfigs.value.data;

const siteLogo = useState(
  "siteLogo",
  () => settings.value?.header_setups?.header_logo,
);

const { data: highlights } = await useServerFetch("/highlights");
const { data: headlines } = await useServerFetch("/headlines");
// const { loggedIn, user, session, fetch, clear } = useUserSession();
const { loggedIn } = useUserSession();

const { data: categoriesData } = await useServerFetch("/categories");
const categories = useCategories();
categories.value = categoriesData;
const { cart, fetchCartOnServer } = useCart();
const cartId = useCookie("cartId");

try {
  await fetchCartOnServer(cartId.value);
  if (
    !cart.value?.shopping_cart_items ||
    !cart.value?.shopping_cart_items?.length
  ) {
    cartId.value = null;
  }
} catch (error) {}

// const totalPrice = computed(() => {
//   return cart.value?.shopping_cart_items?.reduce((sum, item) => {
//     return sum + item.price * item.qty;
//   }, 0);
// });
const totalItems = computed(() => {
  return cart.value?.shopping_cart_items?.length ?? 0;
});

const { wishlist, fetchWishlist } = useWishlist();
await fetchWishlist();

const handleLinkClick = async (to) => {
  await navigateTo(to);
};

useHead({
  htmlAttrs: { lang: locale.value },
  bodyAttrs: { class: locale.value === "en" ? "font-inter" : "font-nsb" },
  link: [
    {
      rel: "icon",
      type: "image/png",
      href: settings.value?.header_setups?.fav_icon,
    },
  ],
});

const header = ref(null);
const searchHeader = ref(null);
const searchHeaderTop = ref(null);
const searchHeaderLinks = ref(null);
const categoryMenu = ref(null);

const handleScroll = () => {
  const headerElement = header.value;
  if (headerElement) {
    const headerHeight = headerElement.offsetHeight;
    if (window.scrollY > headerHeight) {
      searchHeader.value.classList.add("fixed", "lg:py-4", "shadow-md");
      searchHeaderTop.value.classList.add("hidden", "xl:flex");
      searchHeaderLinks.value.classList.add("hidden", "xl:flex");
    } else {
      searchHeader.value.classList.remove("fixed", "lg:py-4", "shadow-md");
      searchHeaderTop.value.classList.remove("hidden", "xl:flex");
      searchHeaderLinks.value.classList.remove("hidden", "xl:flex");
    }
  }
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});
onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>
<template>
  <!-- lg:block -->
  <header ref="header" class="mb-4 bg-white shadow-md">
    <!-- offer scrolls -->
    <Vue3MarqueeHeader
      v-if="
        settings?.header_setups?.show_news_marquee === '1' &&
        headlines?.data?.length
      "
      :items="headlines?.data"
      :pause="settings?.header_setups?.stop_news_marquee === '1'"
      :speed="15"
    />
    <!-- top navbar -->
    <div class="menu-links container z-[1] hidden items-center py-4 lg:flex">
      <NuxtLink
        v-if="settings?.header_setups?.show_get_help === '1'"
        to="/contact-us"
        target="_blank"
        class="menu-link flex items-center gap-2 border-l border-l-primary pe-2 lg:pe-4"
      >
        <NuxtIcon name="support_agent" class="text-24 text-primary" />
        <span class="w-fit whitespace-nowrap">{{ $t("Get Help") }}</span>
      </NuxtLink>
      <NuxtLink
        v-if="settings?.header_setups?.show_track_order === '1'"
        to="/track-order"
        target="_blank"
        class="menu-link flex items-center gap-2 border-l border-l-primary px-2 lg:px-4"
      >
        <NuxtIcon name="local_shipping" class="text-24 text-primary" />
        <span class="w-fit whitespace-nowrap">{{ $t("Track Order") }} </span>
      </NuxtLink>
      <NuxtLink
        v-if="settings?.header_setups?.show_be_come_seller === '1'"
        to="/become-supplier"
        target="_blank"
        class="menu-link flex items-center gap-2 border-l border-l-primary px-2 lg:px-4"
      >
        <NuxtIcon name="package" class="text-24 text-primary" />
        <span class="w-fit whitespace-nowrap">
          {{ $t("Become Supplier") }}
        </span>
      </NuxtLink>
      <NuxtLink
        v-if="settings?.header_setups?.show_app_download === '1'"
        :to="settings?.footer_setups?.play_store_link"
        target="_blank"
        class="menu-link flex items-center gap-2 border-l border-l-primary px-2 lg:px-4"
      >
        <NuxtIcon name="app_promo" class="text-24 text-primary" />
        <span class="w-fit whitespace-nowrap">{{ $t("Download App") }}</span>
      </NuxtLink>

      <div
        v-if="settings?.website_settings?.header_language_on === '1'"
        class="ms-auto flex items-center"
        :class="{
          'border-r border-r-primary pe-4':
            settings?.website_settings?.sign_in_on === '1',
        }"
      >
        <label for="lang" class="sr-only">Language</label>
        <select
          id="lang"
          v-model="locale"
          class="bg-white px-1"
          @change="(e) => setLocale(e.target.value)"
        >
          <option value="en">English</option>
          <option value="bn">বাংলা</option>
        </select>
      </div>
      <div
        v-if="settings?.website_settings?.sign_in_on === '1'"
        :class="{
          'ms-auto': settings?.website_settings?.header_language_on !== '1',
        }"
      >
        <NuxtLink
          v-if="!loggedIn"
          to="/signin"
          class="flex items-center gap-2 px-2 lg:px-4"
        >
          <NuxtIcon name="account_circle" class="text-24 text-primary" />
          <span class="w-fit whitespace-nowrap">{{ $t("Sign In") }}</span>
        </NuxtLink>
        <NuxtLink
          v-else
          to="/dashboard"
          class="flex items-center gap-2 px-2 lg:px-4"
        >
          <NuxtIcon name="account_circle" class="text-24 text-primary" />
          <span class="w-fit whitespace-nowrap">{{ $t("Dashboard") }}</span>
        </NuxtLink>
      </div>
    </div>

    <!-- search navbar -->
    <div
      ref="searchHeader"
      class="left-0 right-0 top-0 z-[999] w-full bg-white py-4 transition duration-500 ease-in-out"
    >
      <nav
        class="container flex flex-col items-center justify-between gap-6 py-4 lg:flex-row lg:gap-10 lg:py-[.375rem]"
      >
        <div
          ref="searchHeaderTop"
          class="flex flex-wrap items-center justify-center gap-2 self-stretch"
        >
          <NuxtIcon
            name="menu"
            class="me-1 shrink-0 text-xl sm:me-2 sm:text-3xl lg:hidden"
            @click="() => (categoriesOpen = true)"
          />
          <NuxtLink to="/" class="shrink-1 me-auto lg:me-0">
            <!-- <ImageComponent
              :src="siteLogo"
              alt="safwahtmart"
              width="248"
              height="48"
              class-name="w-[7.75rem] h-[1.5rem] sm:w-[9.375rem] lg:w-[15.5rem] sm:h-[1.875rem] lg:h-[3rem] object-cover"
              :placeholder-class="`w-[7.75rem] h-[1.5rem] sm:w-[9.375rem] lg:w-[15.5rem] sm:h-[1.875rem] lg:h-[3rem] object-cover`"
              :loading="`eager`"
            /> -->

            <NuxtImg
              :preload="!!siteLogo"
              :src="siteLogo"
              alt="safwahtmart"
              width="248"
              height="48"
              :class-name="`sm:max-w-[9.375rem] lg:max-w-[15.5rem] object-cover aspect-[248/48] ${settings?.website_settings?.header_language_on === '1' ? 'max-w-[5rem]' : 'max-w-[9rem]'}`"
              :loading="`eager`"
            />
          </NuxtLink>
          <div
            v-if="settings?.website_settings?.header_language_on === '1'"
            class="flex items-center text-[12px] lg:hidden"
          >
            <select
              v-model="locale"
              class="lang-select-sm rounded-[4px] border border-stroke bg-white p-[2px]"
              @change="(e) => setLocale(e.target.value)"
            >
              <option value="en">English</option>
              <option value="bn">বাংলা</option>
            </select>
          </div>
          <NuxtLink
            v-if="!loggedIn"
            to="/signin"
            class="flex items-center gap-1 rounded-[4px] border border-stroke p-1 lg:hidden"
          >
            <NuxtIcon
              name="account_circle"
              class="text-[1.1375rem] text-primary"
            />
            <span class="w-fit whitespace-nowrap text-sm">
              {{ $t("Sign In") }}
            </span>
          </NuxtLink>

          <NuxtLink
            v-else
            to="/dashboard"
            class="flex items-center gap-1 rounded-[4px] border border-stroke p-1 lg:hidden"
          >
            <NuxtIcon
              name="account_circle"
              class="text-[1.1375rem] text-primary"
            />
            <span class="w-fit whitespace-nowrap text-sm">
              {{ $t("Dashboard") }}
            </span>
          </NuxtLink>
          <!-- <button
            v-else
            class="flex items-center gap-1 rounded-[4px] border border-stroke bg-primary bg-opacity-50 p-1 lg:hidden"
            aria-label="sign out"
            @click="handleSignout"
          >
            <NuxtIcon
              name="profile"
              class="text-[1.1375rem] text-primary"
            />
            <span class="w-fit whitespace-nowrap text-sm">
              {{ $t("Sign Out") }}
            </span>
          </button> -->
        </div>
        <!-- search -->
        <ProductSearch />

        <!-- links -->
        <div
          ref="searchHeaderLinks"
          class="flex w-full gap-2 sm:gap-4 lg:w-auto"
        >
          <NuxtLink
            to="/products"
            class="group relative flex w-16 flex-1 flex-col items-center gap-2 rounded-2xl border border-stroke px-3 py-2 transition duration-500 ease-in-out hover:bg-primary hover:text-white sm:w-20 sm:flex-auto"
          >
            <NuxtIcon
              name="box"
              class="text-24 text-primary group-hover:text-white"
            />
            <span class="text-sm">{{ $t("Products") }}</span>
            <span
              v-if="
                settings?.header_setups?.show_product_count_number === '1' &&
                settings?.header_setups?.products_count
              "
              class="absolute -top-0 right-1/4 z-[2] -translate-y-1/2 translate-x-1/2 transform rounded-full bg-[#FFE3D7] px-2 py-1 text-sm text-[#E86225] sm:text-base md:-right-0"
            >
              {{
                $n(Number(settings?.header_setups?.products_count), "integer")
              }}
            </span>
          </NuxtLink>
          <NuxtLink
            to="/brands"
            class="group relative flex w-16 flex-1 flex-col items-center gap-2 rounded-2xl border border-stroke px-3 py-2 transition duration-500 ease-in-out hover:bg-primary hover:text-white sm:w-20 sm:flex-auto"
          >
            <NuxtIcon
              name="shoppingmode"
              class="text-24 text-primary group-hover:text-white"
            />
            <span class="text-sm">{{ $t("Brands") }}</span>
            <span
              v-if="
                settings?.header_setups?.show_band_counter === '1' &&
                settings?.header_setups?.brands_count
              "
              class="absolute -top-0 right-1/4 z-[2] -translate-y-1/2 translate-x-1/2 transform rounded-full bg-[#FFE3D7] px-2 py-1 text-sm text-[#E86225] sm:text-base md:-right-0"
            >
              {{ $n(Number(settings?.header_setups?.brands_count), "integer") }}
            </span>
          </NuxtLink>
          <NuxtLink
            to="/wishlist"
            class="group relative flex w-16 flex-1 flex-col items-center gap-2 rounded-2xl border border-stroke px-3 py-2 transition duration-500 ease-in-out hover:bg-primary hover:text-white sm:w-20 sm:flex-auto"
          >
            <NuxtIcon
              name="favorite"
              class="text-24 text-primary group-hover:text-white"
            />
            <span class="text-sm">{{ $t("Wishlist") }}</span>
            <span
              v-if="wishlist?.length"
              class="absolute -top-0 right-1/4 z-[2] -translate-y-1/2 translate-x-1/2 transform rounded-full bg-[#FFE3D7] px-2 py-1 text-sm text-[#E86225] sm:text-base md:-right-0"
            >
              {{ $n(Number(wishlist?.length ?? 0), "integer") }}
            </span>
          </NuxtLink>
          <button
            aria-label="open cart"
            class="group relative flex w-16 flex-1 flex-col items-center gap-2 rounded-2xl border border-stroke px-3 py-2 transition duration-500 ease-in-out hover:bg-primary hover:text-white sm:w-20 sm:flex-auto"
            @click="cartOpen = true"
          >
            <NuxtIcon
              name="shopping_cart"
              class="text-24 text-primary group-hover:text-white"
            />
            <span class="text-sm">
              ৳{{
                $n(Number(cart?.product_price_discounted_total ?? 0), "decimal")
              }}
            </span>
            <span
              v-if="totalItems !== 0"
              class="absolute -top-0 right-1/4 z-[2] -translate-y-1/2 translate-x-1/2 transform rounded-full bg-[#FFE3D7] px-2 py-1 text-sm text-[#E86225] sm:text-base md:-right-0"
            >
              {{ $n(Number(totalItems), "integer") }}
            </span>
          </button>
        </div>
      </nav>
    </div>

    <!-- category/highlight menu -->
    <div ref="categoryMenu" class="container z-[1]">
      <div
        class="mb-3 flex items-center gap-4"
        :class="{ 'mb-0 lg:mb-3': !highlights?.data?.length }"
      >
        <AllCategoryDropdown class="hidden flex-shrink-0 lg:inline-block" />
        <div
          class="flex items-center gap-y-2 overflow-x-auto py-2 empty:hidden lg:flex-wrap"
        >
          <NuxtLink
            v-if="settings?.website_settings?.article_section_on === '1'"
            to="/articles"
            class="menu-link min-w-fit border-e border-e-primary pe-4 transition hover:text-primary hover:underline"
          >
            {{ $t("Articles") }}
          </NuxtLink>
          <NuxtLink
            v-for="highlight in highlights?.data"
            :key="`${highlight.id}`"
            :to="{ path: '/products', query: { highlight: highlight.slug } }"
            class="menu-link min-w-fit border-e border-e-primary px-4 transition first:ps-0 last:border-e-0 hover:text-primary hover:underline"
          >
            {{ translate(highlight.name, highlight?.name_bn) }}
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Old Code:: menu, categories, language for mobile -->
    <!-- <div class="bg-primary py-2 lg:hidden">
      <div class="container">
        <div class="flex gap-2 text-white">
          <div
            class="flex flex-1 items-center gap-1 rounded-md bg-secondary px-2 py-1 text-sm font-semibold"
            role="button"
            aria-label="open menu"
            @click="() => (menuOpen = true)"
          >
            <NuxtIcon name="menu" class="text-24" />
            <span>Menu</span>
          </div>
          <div
            class="flex flex-1 items-center gap-1 rounded-md bg-secondary px-2 py-1 text-sm font-semibold"
            role="button"
            aria-label="open categories menu"
            @click="() => (categoriesOpen = true)"
          >
            <NuxtIcon name="menu" class="text-24" />
            <span>Categories</span>
          </div>
          <div
            class="flex flex-1 items-center border-r border-r-primary text-body"
          >
            <select class="h-full w-full rounded-md bg-white py-1 ps-2 text-sm">
              <option value="1" selected>English</option>
              <option value="1">বাংলা</option>
            </select>
          </div>
        </div>
      </div>
    </div> -->

    <!-- cart sidebar -->
    <CartMenu
      :cart-open="cartOpen && route.path !== '/checkout'"
      :total-price="cart.product_price_discounted_total"
      :total-items="totalItems"
      @cart-close="cartOpen = false"
    />
    <!-- mobile menu sidebar-->
    <div
      class="fixed inset-0 z-[9] bg-black bg-opacity-20"
      :class="[
        menuOpen
          ? 'translate-x-0 ease-in-out'
          : '-translate-x-full ease-in-out',
      ]"
      @click.self="menuOpen = false"
    >
      <div
        class="me-auto h-full w-[25rem] overflow-y-auto bg-white transition"
        :class="[
          menuOpen
            ? 'translate-x-0 ease-in-out'
            : '-translate-x-full ease-in-out',
        ]"
      >
        <div
          class="mb-6 flex items-center bg-primary p-4 text-lg font-medium text-white"
        >
          <NuxtIcon
            name="close"
            class="cursor-pointer text-24"
            role="button"
            aria-label="close cart"
            @click="menuOpen = false"
          />
          <span class="mx-auto">Menu</span>
        </div>
        <ul class="mb-6 flex flex-col gap-4 px-6 underline">
          <li v-for="highlight in highlights?.data" :key="`${highlight.id}`">
            <NuxtLink to="/">
              {{ translate(highlight.name, highlight?.name_bn) }}
            </NuxtLink>
          </li>
          <li v-if="settings?.header_setups?.show_get_help === '1'">
            <NuxtLink to="/contact-us" target="_blank">
              {{ $t("Get Help") }}sX
            </NuxtLink>
          </li>
          <li v-if="settings?.header_setups?.show_track_order === '1'">
            <NuxtLink to="/track-order" target="_blank">
              {{ $t("Track Order") }}
            </NuxtLink>
          </li>
          <li v-if="settings?.header_setups?.show_be_come_seller === '1'">
            <NuxtLink to="/become-supplier" target="_blank">{{
              $t("Become Supplier")
            }}</NuxtLink>
          </li>
          <li v-if="settings?.header_setups?.show_app_download === '1'">
            <NuxtLink
              :to="settings?.footer_setups?.play_store_link"
              target="_blank"
            >
              {{ $t("Download App") }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>

    <!-- categories menu sidebar -->
    <div
      class="fixed inset-0 z-[999] w-full bg-black bg-opacity-20"
      :class="[
        categoriesOpen
          ? 'translate-x-0 ease-in-out'
          : '-translate-x-full ease-in-out',
      ]"
      @click.self="categoriesOpen = false"
    >
      <div
        class="me-auto h-full max-w-[100vw] overflow-y-auto bg-white transition sm:w-[25rem]"
        :class="[
          categoriesOpen
            ? 'translate-x-0 ease-in-out'
            : '-translate-x-full ease-in-out',
        ]"
      >
        <div
          class="flex items-center bg-primary p-4 text-lg font-medium text-white"
        >
          <NuxtIcon
            name="close"
            class="cursor-pointer text-24"
            role="button"
            aria-label="close cart"
            @click="categoriesOpen = false"
          />
          <span class="mx-auto">{{ $t("Categories") }}</span>
        </div>
        <div
          v-for="category in categories?.data"
          :key="`${category.id}`"
          class="collapse rounded-none bg-white"
          :class="{ 'collapse-arrow': category?.child_category?.length }"
        >
          <label class="sr-only" :for="category.id">{{ category.name }}</label>
          <input :id="category.id" type="checkbox" name="category-list" />
          <div class="collapse-title flex items-center gap-4">
            <ImageComponent
              class-name="w-10 h-10 rounded-full "
              :src="category?.img_url ?? null"
              :alt="category?.name ?? null"
            />

            <span
              class="z-[9] block cursor-pointer font-semibold"
              @click="
                () =>
                  handleLinkClick({
                    path: '/products',
                    query: { category: category.slug },
                  })
              "
            >
              {{ translate(category.name, category.name_bn) }}
            </span>
          </div>
          <div
            v-if="category?.child_category?.length"
            class="collapse-content ms-2"
          >
            <div
              v-for="child in category?.child_category"
              :key="`${child.id}`"
              class="mb-2"
            >
              <NuxtLink
                :to="{ path: '/products', query: { category: child.slug } }"
              >
                {{ translate(child.name, child.name_bn) }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.collapse-arrow > .collapse-title:after {
  top: 50%;
}
:where(.collapse > input[type="checkbox"]) {
  min-height: fit-content;
}
.lang-select-sm {
  padding-right: 4px !important;
  background: none;
  text-align: center;
}
.menu-links .menu-link:first-of-type {
  border-left-width: 0px;
  padding-left: 0px;
}
</style>
