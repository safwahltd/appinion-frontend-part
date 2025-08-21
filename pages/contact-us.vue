<script setup>
const { $toast } = useNuxtApp();

const handleSubmit = async (values, { resetForm }) => {
  const data = {
    from_type: "contact_us",
    name: values?.fullName,
    subject: values?.subject,
    phone: values?.phone,
    email: values?.email,
    note: values?.message,
  };

  const formData = new FormData();
  for (const key in data) {
    formData.append(key, data[key]);
  }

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
};

useSeoMeta({
  title: "Contact Us",
});

const { locale } = useI18n();
let formRules = null;
watchEffect(() => {
  formRules = createFormRules(locale.value);
});
</script>
<template>
  <section class="container">
    <h1 class="mb-6 mt-10 text-center text-3xl font-semibold text-primary">
      {{ $t("Contact Us to Get Help") }}
    </h1>
    <h2 class="mb-6 text-center text-xl">{{ $t("Please fill the form") }}</h2>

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
          name="email"
          type="text"
          :placeholder="$t('Email')"
          class="w-full rounded-md border border-stroke px-4 py-2"
          :rules="formRules.emailRule"
        />
        <VeeErrorMessage name="email" class="mb-4 ms-2 text-sm text-red-500" />
      </div>
      <div>
        <VeeField
          name="subject"
          type="text"
          :placeholder="$t('Subject')"
          class="w-full rounded-md border border-stroke px-4 py-2"
          :rules="formRules.required"
        />
        <VeeErrorMessage
          name="subject"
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

      <div class="col-span-1 md:col-span-2">
        <VeeField
          as="textarea"
          name="message"
          class="w-full resize-none rounded-md border border-stroke px-4 py-2"
          rows="15"
          :placeholder="$t('Message')"
          :rules="formRules.required"
        />
        <VeeErrorMessage
          name="message"
          class="mb-4 ms-2 text-sm text-red-500"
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
