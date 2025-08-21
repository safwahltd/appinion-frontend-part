<script setup>
import { DateTime } from "luxon";

const { session } = useUserSession();
const { data } = await useServerFetch("/my-dashboard", {
  headers: {
    Authorization: `Bearer ${session.value.token}`,
  },
});
const { locale } = useI18n();

const getFormattedDate = (date) => {
  return DateTime.fromISO(date)
    .setLocale(locale.value)
    .toFormat("dd LLL yyyy, hh:mma")
    .toUpperCase();
};

const translate = useTranslateField();

useSeoMeta({
  title: "Dashboard",
});

const headers = [
  { text: "ID", value: "serial_no", width: 200 },
  { text: "Date & Time", value: "created_at", width: 200 },
  { text: "Quantity", value: "order_products_count" },
  { text: "Amount", value: "grand_total_amount" },
  { text: "Payment", value: "payment_status" },
  { text: "Status", value: "order_status" },
  { text: "Redeem Points", value: "reedem_point" },
  { text: "Actions", value: "actions" },
];

const searchValue = ref("");
</script>
<template>
  <div>
    <h1 class="mb-5 text-xl font-black text-primary">{{ $t("Dashboard") }}</h1>
    <div class="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      <div class="rounded-md bg-white p-6 shadow">
        <div class="flex gap-3">
          <div
            class="flex h-12 w-12 items-center justify-center rounded-full bg-[#EBEAF2]"
          >
            <NuxtIcon name="package" class="text-24 text-primary" />
          </div>
          <div>
            <div>{{ $t("Total Order") }}</div>
            <div class="text-xl">
              {{ $n(Number(data?.data?.total_order), "integer") }}
            </div>
          </div>
        </div>
      </div>
      <div class="rounded-md bg-white p-6 shadow">
        <div class="flex gap-3">
          <div
            class="flex h-12 w-12 items-center justify-center rounded-full bg-[#EBEAF2]"
          >
            <NuxtIcon name="local_shipping" class="text-24 text-primary" />
          </div>
          <div>
            <div>{{ $t("On Shipment") }}</div>
            <div class="text-xl">
              {{ $n(Number(data?.data?.on_shipment), "integer") }}
            </div>
          </div>
        </div>
      </div>
      <div class="rounded-md bg-white p-6 shadow">
        <div class="flex gap-3">
          <div
            class="flex h-12 w-12 items-center justify-center rounded-full bg-[#EBEAF2]"
          >
            <NuxtIcon name="quick_reorder" class="text-24 text-primary" />
          </div>
          <div>
            <div>{{ $t("Delivered") }}</div>
            <div class="text-xl">
              {{ $n(Number(data?.data?.delivered), "integer") }}
            </div>
          </div>
        </div>
      </div>
      <div class="rounded-md bg-white p-6 shadow">
        <div class="flex gap-3">
          <div
            class="flex h-12 w-12 items-center justify-center rounded-full bg-[#EBEAF2]"
          >
            <NuxtIcon name="disabled_by_default" class="text-24 text-primary" />
          </div>
          <div>
            <div>{{ $t("Cancelled") }}</div>
            <div class="text-xl">
              {{ $n(Number(data?.data?.canceled), "integer") }}
            </div>
          </div>
        </div>
      </div>
      <div class="rounded-md bg-white p-6 shadow">
        <div class="flex gap-3">
          <div
            class="flex h-12 w-12 items-center justify-center rounded-full bg-[#EBEAF2]"
          >
            <NuxtIcon name="payments" class="text-24 text-primary" />
          </div>
          <div>
            <div>{{ $t("Order Amount") }}</div>
            <div class="text-xl">
              ৳{{ $n(Number(data?.data?.order_amount), "integer") }}
            </div>
          </div>
        </div>
      </div>
      <div class="rounded-md bg-white p-6 shadow">
        <div class="flex gap-3">
          <div
            class="flex h-12 w-12 items-center justify-center rounded-full bg-[#EBEAF2]"
          >
            <NuxtIcon
              name="account_balance_wallet"
              class="text-24 text-primary"
            />
          </div>
          <div>
            <div>{{ $t("Refund Amount") }}</div>
            <div class="text-xl">
              ৳{{ $n(Number(data?.data?.refund_amount), "integer") }}
            </div>
          </div>
        </div>
      </div>
      <div class="rounded-md bg-white p-6 shadow">
        <div class="flex gap-3">
          <div
            class="flex h-12 w-12 items-center justify-center rounded-full bg-[#EBEAF2]"
          >
            <NuxtIcon name="favorite" class="text-24 text-primary" />
          </div>
          <div>
            <div>{{ $t("Wishlist") }}</div>
            <div class="text-xl">
              {{ $n(Number(data?.data?.total_wishlist), "integer") }}
            </div>
          </div>
        </div>
      </div>
      <div class="rounded-md bg-white p-6 shadow">
        <div class="flex gap-3">
          <div
            class="flex h-12 w-12 items-center justify-center rounded-full bg-[#EBEAF2]"
          >
            <NuxtIcon name="kid_star" class="text-24 text-primary" />
          </div>
          <div>
            <div>{{ $t("Review") }}</div>
            <div class="text-xl">
              {{ $n(Number(data?.data?.total_review), "integer") }}
            </div>
          </div>
        </div>
      </div>
      <div class="rounded-md bg-white p-6 shadow">
        <div class="flex gap-3">
          <div
            class="flex h-12 w-12 items-center justify-center rounded-full bg-[#EBEAF2]"
          >
            <NuxtIcon name="box_add" class="text-24 text-primary" />
          </div>
          <div>
            <div>{{ $t("Product Request") }}</div>
            <div class="text-xl">
              {{ $n(Number(data?.data?.total_product_request), "integer") }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <h2 class="mb-5 text-xl font-black text-primary">
      {{ $t("My Orders") }}
    </h2>
    <div class="flex flex-col gap-2">
      <label for="searchByOrderId" class="sr-only">Search By Order ID</label>
      <input
        id="searchByOrderId"
        v-model="searchValue"
        type="text"
        class="mb-4 w-full rounded-md border border-black px-4 py-2"
        :placeholder="$t('Search by Order ID')"
      />
    </div>
    <div class="mb-20 overflow-x-auto">
      <ClientOnly>
        <EasyDataTable
          :headers="headers"
          :items="data?.data?.my_order"
          table-class-name="customize-table"
          header-text-direction="center"
          body-text-direction="center"
          :search-field="'serial_no'"
          :search-value="searchValue"
          :rows-per-page="10"
          alternating
        >
          <template #header-serial_no="header">
            {{ $t(header.text) }}
          </template>
          <template #header-created_at="header">
            {{ $t(header.text) }}
          </template>
          <template #header-order_products_count="header">
            {{ $t(header.text) }}
          </template>
          <template #header-grand_total_amount="header">
            {{ $t(header.text) }}
          </template>
          <template #header-payment_status="header">
            {{ $t(header.text) }}
          </template>
          <template #header-order_status="header">
            {{ $t(header.text) }}
          </template>
          <template #header-reedem_point="header">
            {{ $t(header.text) }}
          </template>
          <template #header-actions="header">
            {{ $t(header.text) }}
          </template>

          <template #item-created_at="{ created_at }">
            {{ getFormattedDate(created_at) }}
          </template>
          <template #item-order_products_count="{ order_products_count }">
            {{ $n(Number(order_products_count), "integer") }}
          </template>
          <template #item-grand_total_amount="{ grand_total_amount }">
            ৳{{ $n(Number(grand_total_amount), "integer") }}
          </template>
          <template #item-order_status="{ order_status }">
            {{ translate(order_status?.name, order_status?.name_bn) }}
          </template>
          <template #item-reedem_point="{ reedem_point }">
            {{ $n(Number(reedem_point), "integer") ?? $n(0, "integer") }}
          </template>
          <template #item-actions="{ id }">
            <div class="flex justify-center">
              <NuxtLink :to="`/order-details/${id}`">
                <NuxtIcon
                  name="visibility"
                  class="cursor-pointer text-24 transition ease-in-out hover:text-primary"
                />
              </NuxtLink>
            </div>
          </template>
        </EasyDataTable>
      </ClientOnly>
    </div>
  </div>
</template>
