<script setup>
const { status, order_id, message } = useRoute().query;
const { fetch } = useUserSession();
await fetch();
</script>
<template>
  <div class="container h-screen pt-10">
    <div
      v-if="status === 'success'"
      class="mb-6 flex flex-col items-center justify-center"
    >
      <NuxtIcon name="check" class="mb-4 text-[60px] text-success" />
      <div class="text-center text-lg font-semibold md:text-xl">
        {{ $t("Your order") }}
        ({{ order_id }}) {{ $t("placed successfully.") }} <br />
        <br />
        {{
          $t(
            "You will get a phone call shortly to confirm the order verbally. We appreciate your co-operation. Thanks.",
          )
        }}
      </div>
    </div>
    <div v-else class="mb-6 flex flex-col items-center justify-center">
      <NuxtIcon name="close" class="text-[60px] text-red-500" />
      <div class="text-xl font-semibold">{{ $t("Order Failed") }}</div>
    </div>
    <div class="mb-6 text-center text-lg">{{ message }}</div>

    <!-- <h1 v-if="order_id" class="mb-6 text-center text-lg">
      {{ $t("Your Order ID") }}: {{ order_id }}
    </h1> -->
    <div class="text-center">
      <NuxtLink
        to="/"
        class="btn mx-auto bg-primary text-white hover:bg-primary"
      >
        {{ $t("Back to Homepage") }}
      </NuxtLink>
    </div>
  </div>
</template>
