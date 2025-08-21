<script setup>
const attachment = ref(null);
const { $toast } = useNuxtApp();

const handleSubmit = async (values, { resetForm }) => {
  const data = {
    from_type: "appointment",
    name: values?.fullName,
    institute_name: values?.institueName,
    phone: values?.phone,
    email: values?.email,
    address: values?.address,
    note: values?.note,
  };

  const formData = new FormData();
  for (const key in data) {
    formData.append(key, data[key]);
  }
  if (values?.attachment) {
    formData.append("attachment_file", values.attachment);
  }

  try {
    await useLiveFetch("/customer-message", {
      method: "POST",
      body: formData,
      onResponse: ({ response }) => {
        if (response.status === 200) {
          $toast.success(response._data.message);
          resetForm();
        } else {
          $toast.error(response._data.message);
        }
      },
    });
  } catch (error) {}
};

useSeoMeta({
  title: "Appointment",
});

const { locale } = useI18n();
let formRules = null;
watchEffect(() => {
  formRules = createFormRules(locale.value);
});
const settings = useSettings();
</script>
<template>
  <section class="container">
    <h1 class="mb-6 mt-10 text-center text-3xl font-semibold text-primary">
      {{ $t("Appointment") }}
    </h1>
    <!-- <h2 class="mb-6 text-center text-xl">{{ $t("Please fill the form") }}</h2> -->
    <h2 class="mb-6 text-center text-xl">
      {{ settings?.banner_forms?.appointment_logo?.instruction }}
    </h2>

    <VeeForm
      class="mx-auto mb-10 grid max-w-[55rem] grid-cols-1 gap-4 rounded-2xl border border-stroke bg-white p-10 md:grid-cols-2"
      @submit="handleSubmit"
    >
      <div>
        <VeeField
          name="fullName"
          type="text"
          :placeholder="$t('Full Name')"
          class="w-full rounded-md border border-stroke px-4 py-2"
          :rules="formRules.required"
        />
        <VeeErrorMessage
          name="fullName"
          class="mb-4 ms-2 text-sm text-red-500"
        />
      </div>
      <div>
        <VeeField
          name="institueName"
          type="text"
          :placeholder="$t('Institute Name')"
          class="w-full rounded-md border border-stroke px-4 py-2"
        />
        <VeeErrorMessage
          name="institueName"
          class="mb-4 ms-2 text-sm text-red-500"
        />
      </div>
      <div>
        <VeeField
          name="phone"
          type="tel"
          :placeholder="$t('Phone')"
          class="w-full rounded-md border border-stroke px-4 py-2"
          :rules="formRules.phoneRule"
        />
        <VeeErrorMessage name="phone" class="mb-4 ms-2 text-sm text-red-500" />
      </div>
      <div>
        <VeeField
          name="email"
          type="email"
          :placeholder="$t('Email')"
          class="w-full rounded-md border border-stroke px-4 py-2"
          :rules="formRules.emailRule"
        />
        <VeeErrorMessage name="email" class="mb-4 ms-2 text-sm text-red-500" />
      </div>
      <div class="col-span-1 md:col-span-2">
        <VeeField
          name="address"
          type="text"
          :placeholder="$t('Address')"
          class="w-full rounded-md border border-stroke px-4 py-2"
        />
        <VeeErrorMessage
          name="address"
          class="mb-4 ms-2 text-sm text-red-500"
        />
      </div>
      <div class="col-span-1 md:col-span-2">
        <VeeField
          as="textarea"
          name="note"
          class="w-full resize-none rounded-md border border-stroke px-4 py-2"
          rows="15"
          :placeholder="$t('Note')"
        />
        <VeeErrorMessage name="note" class="mb-4 ms-2 text-sm text-red-500" />
      </div>
      <div class="col-span-1 flex flex-col md:col-span-2">
        <VeeField
          id="attachment"
          v-model="attachment"
          name="attachment"
          type="file"
          class="hidden"
          accept="image/*,.pdf,.doc,.docx"
          :rules="formRules.mediaRule"
        />
        <label
          for="attachment"
          class="flex w-fit gap-3 rounded-full border border-stroke px-6 py-3 text-primary"
        >
          <NuxtIcon name="attachment" class="text-24 text-primary" />
          <span class="text-lg font-medium">{{ $t("Attachment") }}</span>
        </label>
        <div class="ms-3 mt-2 text-sm">*PNG/JPG/JPEG/PDF(MAX 25MB)</div>
        <div class="text-md ms-4 mt-2 inline-block">{{ attachment?.name }}</div>
        <VeeErrorMessage
          name="attachment"
          class="mb-4 ms-5 text-sm text-red-500"
        />
      </div>

      <button
        type="submit"
        class="col-span-1 w-full rounded-2xl bg-success p-3 font-semibold text-white md:col-span-2"
        aria-label="Confirm Order"
      >
        {{ $t("Submit") }}
      </button>
    </VeeForm>
  </section>
</template>
