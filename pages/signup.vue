<script setup>
definePageMeta({
  middleware: "already-logged-in",
});

const { fetch } = useUserSession();
const name = ref(null);
const email = ref(null);
const phone = ref(null);
const isPhoneValid = computed(() => /^\d{11}$/.test(phone.value?.toString()));
const otp = ref(null);
const isOtpValid = computed(() => otp.value?.toString()?.length >= 4);
const isOtpSent = ref(false);
const { $toast } = useNuxtApp();
const config = useRuntimeConfig();
const { startTimer, formattedTime, timeLeft } = useTimer(
  Number(config.public.resendOtpMin) * 60,
);

const isOtpRequested = ref(false);

const sendOtp = async () => {
  isOtpRequested.value = true;
  // need to try catch to remove warning; but error shown in onResponse
  try {
    await useLiveFetch("/send-otp", {
      method: "POST",
      body: {
        phone: phone.value,
      },
      onRequest: () => {
        startTimer();
      },
      onResponse: ({ response }) => {
        if (response.status === 200) {
          isOtpSent.value = true;
          $toast.info(response._data?.message ?? response.status);
        } else {
          $toast.error(response._data?.message ?? response.status);
        }
      },
    });
  } catch (error) {}
};
const { fetchWishlistClient } = useWishlist();

const handleSignup = async () => {
  try {
    await useLiveFetch("/auth/signup", {
      baseURL: "/api",
      method: "POST",
      body: {
        name: name.value,
        email: email.value,
        phone: phone.value,
        otp: otp.value,
        type: "sign-up",
      },
      onResponse: async ({ response }) => {
        if (response.status === 200) {
          // login success
          $toast.info(response._data?.message ?? response.status.toString());
          // update session
          await fetch();
          // TODO: Redirect to reference page
          // redirect to desired route
          await fetchWishlistClient();
          await navigateTo("/");
        } else {
          timeLeft.value = 0;

          $toast.error(
            response._data?.data?.message ?? response.status.toString(),
          );
        }
      },
    });
  } catch (error) {}
};

const siteLogo = useState("siteLogo");
const { locale } = useI18n();
let formRules = null;
watchEffect(() => {
  formRules = createFormRules(locale.value);
});
const settings = useState("settings");

useSeoMeta({
  title: settings.value?.seo_settings?.registration_meta_title,
  ogTitle: settings.value?.seo_settings?.registration_meta_title,
  description: settings?.value?.seo_settings?.registration_meta_description,
  ogDescription: settings?.value?.seo_settings?.registration_meta_description,
  keywords: settings?.value?.seo_settings?.meta_keyword,
  ogSiteName: settings.value?.company_settings?.company_name,
});
</script>
<template>
  <section class="container mb-20">
    <div class="mx-auto max-w-[23rem] rounded-3xl bg-white p-10 shadow">
      <VeeForm class="mb-8 grid grid-cols-1" @submit="handleSignup">
        <ImageComponent
          :src="siteLogo"
          alt="safwahtmart"
          width="248"
          height="48"
          class-name="w-[9.375rem] lg:w-[15.5rem] h-[1.875rem] lg:h-[3rem] object-cover mb-6 mx-auto"
          :placeholder-class="`w-[9.375rem] h-[1.875rem] lg:w-[15.5rem] lg:h-[3rem] object-cover mb-6 mx-auto`"
          :loading="`eager`"
        />
        <h1 class="mb-6 text-center">Welcome To Safwah Mart</h1>
        <VeeField
          v-model="name"
          type="text"
          :placeholder="$t('Enter Name')"
          class="mb-4 rounded-md border border-stroke px-4 py-2"
          name="name"
          :rules="formRules.nameRule"
        />
        <VeeErrorMessage name="name" class="mb-4 ms-2 text-sm text-red-500" />
        <VeeField
          v-model="email"
          type="email"
          :placeholder="$t('Enter Email')"
          class="mb-4 rounded-md border border-stroke px-4 py-2"
          name="email"
          :rules="formRules.emailRule"
        />
        <VeeErrorMessage name="email" class="mb-4 ms-2 text-sm text-red-500" />

        <VeeField
          v-model="phone"
          type="tel"
          :placeholder="$t('Please enter your Phone no.')"
          class="mb-4 rounded-md border border-stroke px-4 py-2"
          name="phone"
          :rules="formRules.phoneRule"
        />
        <VeeErrorMessage name="phone" class="mb-4 ms-2 text-sm text-red-500" />

        <div v-if="isOtpSent" class="relative flex items-center justify-center">
          <VeeField
            v-model="otp"
            type="text"
            :placeholder="$t('Enter OTP')"
            class="mb-4 w-full rounded-md border border-stroke px-4 py-2"
            name="otp"
          />
          <NuxtIcon
            name="check"
            class="absolute right-4 top-1/2 -translate-y-[1.25rem] text-24"
            :class="isOtpValid ? 'text-success' : 'text-grey'"
          />
        </div>
        <button
          type="button"
          class="mb-4 w-full rounded-full bg-secondary py-2 text-white disabled:cursor-not-allowed disabled:bg-grey"
          :disabled="name && isPhoneValid && timeLeft === 0 ? false : true"
          @click="sendOtp"
        >
          {{ isOtpRequested ? $t("Resend OTP") : $t("Send OTP") }}
        </button>
        <div v-if="timeLeft > 0" class="mb-4 text-center">
          {{ $t("Resend OTP") }} ({{ formattedTime }})
        </div>
        <button
          v-if="isOtpSent"
          type="submit"
          class="mb-4 w-full rounded-full bg-secondary py-2 text-white disabled:cursor-not-allowed disabled:bg-grey"
          :disabled="isOtpValid && isPhoneValid && name?.length ? false : true"
        >
          {{ $t("Sign Up") }}
        </button>
      </VeeForm>
      <div class="mb-6 flex justify-center gap-4">
        <NuxtLink
          v-if="settings?.website_settings?.login_facebook_on === '1'"
          external
          to="/api/auth/facebook"
          aria-label="login with google"
        >
          <img src="~/assets/icons/facebook-color.svg" class="h-14 w-14" />
        </NuxtLink>
        <NuxtLink
          v-if="settings?.website_settings?.login_google_on === '1'"
          external
          to="/api/auth/google"
          aria-label="login with google"
        >
          <img src="~/assets/icons/google-color.svg" class="h-14 w-14" />
        </NuxtLink>
      </div>
      <p class="mb-6 text-center">{{ $t("Already Member") }}?</p>
      <NuxtLink
        to="/signin"
        class="inline-block w-full rounded-full bg-primary py-2 text-center text-white"
      >
        {{ $t("Sign In") }}
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.shadow {
  box-shadow:
    0px 0px 4px 0px rgba(50, 46, 126, 0.04),
    0px 8px 16px 0px rgba(50, 46, 126, 0.08);
}
</style>
