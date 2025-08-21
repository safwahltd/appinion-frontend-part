<script setup>
definePageMeta({
  layout: "user",
  middleware: "logged-in",
});

const { session } = useUserSession();

const { profile, getProfile } = useUser();
await getProfile();
const selectedPhoto = ref(null);
const { $toast } = useNuxtApp();
const updateProfile = async (values) => {
  const formData = new FormData();

  for (const key in values) {
    const value = values[key];
    if (value !== undefined && value !== null && value !== "") {
      formData.append(key, value);
    }
  }

  try {
    await useLiveFetch("/profile-update", {
      method: "POST",
      body: formData,
      headers: {
        Authorization: `Bearer ${session.value.token}`,
      },
      onResponse: async ({ response }) => {
        if (response.status === 200) {
          $toast.success(response._data.message);
          await getProfile();
        } else {
          $toast.error(response._data.message);
        }
      },
    });
  } catch (error) {}
};

const showImage = (event) => {
  const file = event.target.files[0];
  const reader = new FileReader();
  reader.onload = (e) => {
    selectedPhoto.value = e.target.result;
  };
  reader.readAsDataURL(file);
};

useSeoMeta({
  title: "Profile",
});

const { locale } = useI18n();
let formRules = null;
watchEffect(() => {
  formRules = createFormRules(locale.value);
});

const isFormReady = ref(false);
onMounted(() => {
  isFormReady.value = true;
});
</script>
<template>
  <div class="max-w-[35rem]">
    <div class="mb-5 flex items-center justify-between">
      <h1 class="text-xl font-black text-primary">{{ $t("Profile") }}</h1>
      <!-- <button
        class="flex items-center rounded-md bg-secondary px-2 py-1 text-white"
      >
        <NuxtIcon name="edit_square" class="me-2 text-24" />
        <span>Edit Profile</span>
      </button> -->
    </div>
    <div class="mb-20 rounded-md border border-stroke bg-white p-6 shadow">
      <VeeForm class="flex flex-col justify-center" @submit="updateProfile">
        <ImageComponent
          width="80"
          height="80"
          :src="selectedPhoto ?? profile.photo_url"
          :alt="profile.name ?? ''"
          class-name="max-w-20 aspect-square rounded-full mx-auto mb-4"
        />
        <label
          for="profilePicture"
          class="mx-auto mb-6 flex w-fit cursor-pointer items-center rounded-md bg-secondary px-2 py-1 text-white"
        >
          <NuxtIcon name="edit_square" class="me-2 text-24" />
          <span>{{ $t("Profile Picture") }}</span>
          <VeeField
            id="profilePicture"
            type="file"
            class="hidden"
            name="photo"
            :rules="formRules.imageRule"
            @change="showImage"
          />
        </label>
        <VeeErrorMessage
          name="photo"
          class="mb-4 ms-2 inline-block text-sm text-red-500"
        />
        <VeeField
          v-model="profile.name"
          type="text"
          :placeholder="$t('Name')"
          class="mb-4 rounded-md border border-stroke px-4 py-2"
          name="name"
          :rules="formRules.required"
        />
        <VeeErrorMessage
          name="name"
          class="mb-4 ms-2 inline-block text-sm text-red-500"
        />
        <VeeField
          v-model="profile.email"
          type="email"
          :placeholder="$t('Email')"
          class="mb-4 rounded-md border border-stroke px-4 py-2"
          name="email"
        />
        <VeeErrorMessage
          name="email"
          class="mb-4 ms-2 inline-block text-sm text-red-500"
        />
        <input
          v-model="profile.phone"
          name="phone"
          type="tel"
          :placeholder="$t('Phone')"
          class="mb-2 rounded-md border border-stroke px-4 py-2"
          :disabled="true"
        />
        <div class="mb-4 ml-2 text-sm">
          *{{
            $t("To update your phone number, please contact with Safwah Mart.")
          }}
        </div>
        <VeeField
          v-model="profile.gender"
          name="gender"
          as="select"
          class="mb-6 rounded-md border border-stroke px-4 py-2"
        >
          <option value="" disabled selected>{{ $t("Gender") }}</option>
          <option value="1">{{ $t("Male") }}</option>
          <option value="2">{{ $t("Female") }}</option>
        </VeeField>

        <button
          type="submit"
          class="w-full rounded-md bg-primary p-3 text-white disabled:cursor-not-allowed disabled:bg-grey"
          aria-label="Confirm Order"
          :disabled="!isFormReady"
        >
          {{ $t("Update Profile") }}
        </button>
      </VeeForm>
    </div>
  </div>
</template>
