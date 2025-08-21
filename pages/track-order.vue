<script setup>
const { locale } = useI18n();
let formRules = null;
watchEffect(() => {
  formRules = createFormRules(locale.value);
});
const { $toast } = useNuxtApp();
const config = useRuntimeConfig();
const enableProxy =
  config.public.enableProxy === true || config.public.enableProxy === "true";

const baseUrl = enableProxy ? "/api/admin" : config.public.apiUrl;

const trackingData = ref(null);
const loading = ref(false);

// NOTE: For unknown reasons, useLiveFetch/$fetch sends two requests on error
const handleSubmit = async (values, { resetForm }) => {
  trackingData.value = null;
  loading.value = true;
  try {
    const res = await fetch(
      `${baseUrl}/orders/tracking-order/${values.trackId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    const data = await res.json();
    if (res.status === 200) {
      // resetForm();
      trackingData.value = data.data;
      // await navigateTo(
      //   { path: data?.data?.url },
      //   {
      //     external: true,
      //     open: {
      //       target: "_blank",
      //     },
      //   },
      // );
    } else {
      $toast.error(data.message);
    }
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
};
</script>
<template>
  <section class="container">
    <h1 class="mb-6 mt-10 text-center text-3xl font-semibold text-primary">
      {{ $t("Track your order") }}
    </h1>
    <VeeForm
      class="mx-auto mb-10 grid max-w-[35rem] grid-cols-1 rounded-2xl border border-stroke bg-white p-10"
      @submit="handleSubmit"
    >
      <VeeField
        name="trackId"
        type="text"
        :placeholder="$t('Enter Order Id')"
        class="mb-4 w-full rounded-md border border-stroke px-4 py-2"
        :rules="formRules.required"
      />
      <VeeErrorMessage
        name="trackId"
        class="mb-4 ms-2 inline-block text-sm text-red-500"
      />
      <button
        type="submit"
        class="w-full rounded-2xl bg-success p-3 font-semibold text-white"
        aria-label="Track Order"
      >
        {{ $t("Track your order") }}
      </button>
    </VeeForm>

    <div class="mb-20 min-h-[12.5rem]">
      <ul
        v-if="trackingData?.length"
        class="timeline timeline-vertical justify-start md:timeline-horizontal sm:justify-center"
      >
        <li v-for="(item, index) in trackingData" :key="item.id">
          <hr v-if="index !== 0" class="bg-primary" />
          <div class="timeline-middle">
            <nuxt-icon name="check_circle_fill" class="text-24 text-primary" />
          </div>
          <div
            class="timeline-box"
            :class="[index % 2 === 0 ? 'timeline-start' : 'timeline-end']"
          >
            {{ item?.order_status_txt }}
          </div>
          <hr v-if="index !== trackingData?.length - 1" class="bg-primary" />
        </li>
      </ul>
      <div v-else-if="loading" class="skeleton mx-auto h-[6rem] w-1/2" />
    </div>
  </section>
</template>
