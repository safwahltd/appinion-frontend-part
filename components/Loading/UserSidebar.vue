<template>
  <div class="rounded-md p-6 shadow">
    <div class="skeleton mx-auto mb-2 h-20 w-20 rounded-full" />
    <div class="skeleton mx-auto mb-2 h-4 w-3/4" />
    <div class="skeleton mx-auto mb-2 h-4 w-1/2" />
    <div class="skeleton mx-auto mb-2" />
    <div class="skeleton mx-auto mb-6" />
    <NuxtLink
      to="/dashboard"
      class="mb-4 hidden items-center gap-3 border-b border-b-stroke pb-4 md:flex"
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
        Dashboard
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
        Profile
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
        Wishlist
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
        Reviews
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
        Product Request
      </span>
      <NuxtIcon name="chevron_right" class="ms-auto text-base" />
    </NuxtLink>
    <NuxtLink to="/addresses" class="mb-4 hidden items-center gap-3 md:flex">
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
        Addresses
      </span>
      <NuxtIcon name="chevron_right" class="ms-auto text-base" />
    </NuxtLink>

    <div
      class="flex gap-4 overflow-x-auto text-nowrap pb-2 underline md:hidden"
    >
      <NuxtLink
        to="/dashboard"
        :class="{
          'font-bold text-primary': $route.path === '/dashboard',
        }"
      >
        Dashboard
      </NuxtLink>
      <NuxtLink
        to="/profile"
        :class="{
          'font-bold text-primary': $route.path === '/profile',
        }"
      >
        Profile
      </NuxtLink>
      <NuxtLink
        to="/wishlist"
        :class="{
          'font-bold text-primary': $route.path === '/wishlist',
        }"
      >
        Wishlist
      </NuxtLink>
      <NuxtLink
        to="/reviews"
        :class="{
          'font-bold text-primary': $route.path === '/reviews',
        }"
      >
        Reviews
      </NuxtLink>
      <NuxtLink
        to="/product-request"
        :class="{
          'font-bold text-primary': $route.path === '/product-request',
        }"
      >
        Product Request
      </NuxtLink>
      <NuxtLink
        to="/addresses"
        :class="{
          'font-bold text-primary': $route.path === '/addresses',
        }"
      >
        Addresses
      </NuxtLink>
    </div>
  </div>
</template>
