<script setup>
const { profile, getProfile, pointRate } = useUser();
await getProfile();

const { $toast } = useNuxtApp();
const { clear } = useUserSession();
const { address } = useAddress();
const { wishlist } = useWishlist();

const handleSignout = async () => {
  await clear();
  profile.value = {};
  address.value.savedAddressList = [];
  wishlist.value = [];
  await navigateTo("/");
  $toast.success("Successfully Signed out");
};

const confirm = ref(null);
const settings = useSettings();
</script>
<template>
  <div class="rounded-md bg-white p-6 shadow">
    <ImageComponent
      width="80"
      height="80"
      :src="profile?.photo_url ?? ''"
      :alt="profile?.name ?? ''"
      class="mx-auto mb-2 aspect-square max-w-20 rounded-full"
    />
    <div class="mb-2 text-center font-medium">{{ profile?.name }}</div>
    <div class="mb-2 text-center text-sm">ID: {{ profile?.userid }}</div>
    <template v-if="settings?.point_setup?.is_active === '1'">
      <div
        v-if="profile?.earned_point || profile?.reedem_point"
        class="mx-auto mb-2 w-fit rounded-full bg-[#F3FFF1] px-2 py-1 text-center text-success"
      >
        Points: {{ profile?.earned_point - profile?.reedem_point }}
      </div>
      <div class="text-center">({{ pointRate }})</div>
    </template>
    <NuxtLink
      to="/dashboard"
      class="mb-4 mt-6 hidden items-center gap-3 border-b border-b-stroke pb-4 md:flex"
    >
      <span
        class="flex h-8 w-8 items-center justify-center rounded-full bg-[#EBEAF2]"
      >
        <NuxtIcon name="monitoring" class="text-24 text-primary" />
      </span>
      <span
        :class="{
          'font-bold text-primary underline': $route.path === '/dashboard',
        }"
      >
        {{ $t("Dashboard") }}
      </span>
      <NuxtIcon name="chevron_right" class="ms-auto text-base" />
    </NuxtLink>
    <NuxtLink
      to="/profile"
      class="mb-4 hidden items-center gap-3 border-b border-b-stroke pb-4 md:flex"
    >
      <span
        class="flex h-8 w-8 items-center justify-center rounded-full bg-[#EBEAF2]"
      >
        <NuxtIcon name="account_circle" class="text-24 text-primary" />
      </span>
      <span
        :class="{
          'font-bold text-primary underline': $route.path === '/profile',
        }"
      >
        {{ $t("Profile") }}
      </span>
      <NuxtIcon name="chevron_right" class="ms-auto text-base" />
    </NuxtLink>
    <NuxtLink
      to="/wishlist"
      class="mb-4 hidden items-center gap-3 border-b border-b-stroke pb-4 md:flex"
    >
      <span
        class="flex h-8 w-8 items-center justify-center rounded-full bg-[#EBEAF2]"
      >
        <NuxtIcon name="favorite" class="text-24 text-primary" />
      </span>
      <span
        :class="{
          'font-bold text-primary underline': $route.path === '/wishlist',
        }"
      >
        {{ $t("Wishlist") }}
      </span>
      <NuxtIcon name="chevron_right" class="ms-auto text-base" />
    </NuxtLink>
    <NuxtLink
      to="/reviews"
      class="mb-4 hidden items-center gap-3 border-b border-b-stroke pb-4 md:flex"
    >
      <span
        class="flex h-8 w-8 items-center justify-center rounded-full bg-[#EBEAF2]"
      >
        <NuxtIcon name="kid_star" class="text-24 text-primary" />
      </span>
      <span
        :class="{
          'font-bold text-primary underline': $route.path === '/reviews',
        }"
      >
        {{ $t("Reviews") }}
      </span>
      <NuxtIcon name="chevron_right" class="ms-auto text-base" />
    </NuxtLink>
    <NuxtLink
      to="/product-request"
      class="mb-4 hidden items-center gap-3 border-b border-b-stroke pb-4 md:flex"
    >
      <span
        class="flex h-8 w-8 items-center justify-center rounded-full bg-[#EBEAF2]"
      >
        <NuxtIcon name="box_add" class="text-24 text-primary" />
      </span>
      <span
        :class="{
          'font-bold text-primary underline':
            $route.path === '/product-request',
        }"
      >
        {{ $t("Product Request") }}
      </span>
      <NuxtIcon name="chevron_right" class="ms-auto text-base" />
    </NuxtLink>
    <NuxtLink
      to="/addresses"
      class="mb-4 hidden items-center gap-3 border-b border-b-stroke pb-4 md:flex"
    >
      <span
        class="flex h-8 w-8 items-center justify-center rounded-full bg-[#EBEAF2]"
      >
        <NuxtIcon name="distance" class="text-24 text-primary" />
      </span>
      <span
        :class="{
          'font-bold text-primary underline': $route.path === '/addresses',
        }"
      >
        {{ $t("Addresses") }}
      </span>
      <NuxtIcon name="chevron_right" class="ms-auto text-base" />
    </NuxtLink>
    <button
      class="mb-4 hidden w-full items-center gap-3 md:flex"
      aria-label="sign out"
      @click="confirm.modal.showModal()"
    >
      <span
        class="flex h-8 w-8 items-center justify-center rounded-full bg-[#EBEAF2]"
      >
        <NuxtIcon name="logout" class="text-24 text-primary" />
      </span>
      <span>
        {{ $t("Sign Out") }}
      </span>
      <NuxtIcon name="chevron_right" class="ms-auto text-base" />
    </button>

    <!-- Mobile view -->
    <div
      class="flex items-center gap-4 overflow-x-auto text-nowrap pb-2 underline md:hidden"
    >
      <NuxtLink
        to="/dashboard"
        :class="{
          'font-bold text-primary': $route.path === '/dashboard',
        }"
      >
        {{ $t("Dashboard") }}
      </NuxtLink>
      <NuxtLink
        to="/profile"
        :class="{
          'font-bold text-primary': $route.path === '/profile',
        }"
      >
        {{ $t("Profile") }}
      </NuxtLink>
      <NuxtLink
        to="/wishlist"
        :class="{
          'font-bold text-primary': $route.path === '/wishlist',
        }"
      >
        {{ $t("Wishlist") }}
      </NuxtLink>
      <NuxtLink
        to="/reviews"
        :class="{
          'font-bold text-primary': $route.path === '/reviews',
        }"
      >
        {{ $t("Reviews") }}
      </NuxtLink>
      <NuxtLink
        to="/product-request"
        :class="{
          'font-bold text-primary': $route.path === '/product-request',
        }"
      >
        {{ $t("Product Request") }}
      </NuxtLink>
      <NuxtLink
        to="/addresses"
        :class="{
          'font-bold text-primary': $route.path === '/addresses',
        }"
      >
        {{ $t("Addresses") }}
      </NuxtLink>
      <button
        class="flex items-center gap-1 rounded-[4px] border border-stroke bg-red-100 bg-opacity-50 p-1"
        aria-label="sign out"
        @click="confirm.modal.showModal()"
      >
        <span class="w-fit whitespace-nowrap">{{ $t("Sign Out") }}</span>
      </button>
    </div>
    <ConfirmModal ref="confirm" @yes="handleSignout" />
  </div>
</template>
