<script setup>
const { contactPersonNumber } = defineProps({
  contactPersonNumber: {
    type: [String, null],
    required: false,
    default: null,
  },
});

const modal = ref(null);
const id = ref(null);

const phone = ref(contactPersonNumber);
const otp = ref(null);
const isOtpValid = computed(() => otp.value?.toString()?.length >= 4);
const isOtpSent = ref(null);
const isPhoneValid = computed(() => /^\d{11}$/.test(phone.value?.toString()));
const isOtpRequested = ref(false);

const message = ref("Verfication");
const config = useRuntimeConfig();
const { startTimer, formattedTime, timeLeft } = useTimer(
  Number(config.public.resendOtpMin) * 60,
);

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
          message.value = response._data?.message ?? response.status;
        } else {
          message.value = response._data?.message ?? response.status;
        }
      },
    });
  } catch (error) {}
};

const otpForm = ref(null);

const handleClose = () => {
  otpForm.value.resetForm();
  modal.value.close();
};

const handleSubmit = () => {
  modal.value.close();
  // resetForm();
  emit("submit");
};

const emit = defineEmits(["submit"]);
defineExpose({ modal, id, otpForm, phone });

const { locale } = useI18n();
let formRules = null;
watchEffect(() => {
  formRules = createFormRules(locale.value);
});

const siteLogo = useState("siteLogo");
</script>
<template>
  <Teleport to="body">
    <dialog id="return-order" ref="modal" class="modal">
      <div class="modal-box max-w-[23rem] bg-white p-6">
        <button
          class="btn btn-circle btn-ghost btn-sm absolute right-2 top-2 outline-none"
          aria-label="close-popup"
          @click="handleClose"
        >
          ✕
        </button>
        <VeeForm
          ref="otpForm"
          class="mb-8 grid grid-cols-1"
          @submit="handleSubmit"
        >
          <ImageComponent
            :src="siteLogo"
            alt="Safwah Mart Logo"
            width="248"
            height="48"
            class-name="w-[9.375rem] lg:w-[15.5rem] h-[1.875rem] lg:h-[3rem] object-cover mx-auto mb-6"
            :placeholder-class="`w-[9.375rem] h-[1.875rem] lg:w-[15.5rem] lg:h-[3rem] object-cover`"
            :loading="`eager`"
          />
          <h1 class="mb-6 text-center">{{ message }}</h1>
          <VeeField
            v-model="phone"
            name="phone"
            type="tel"
            :placeholder="$t('Please enter your Phone no.')"
            class="mb-4 rounded-md border border-stroke px-4 py-2"
            :rules="formRules.phoneRule"
            :disabled="true"
          />
          <VeeErrorMessage
            name="phone"
            class="mb-4 ms-2 text-sm text-red-500"
          />
          <div
            v-if="isOtpSent"
            class="relative flex items-center justify-center"
          >
            <VeeField
              v-model="otp"
              name="otp"
              type="text"
              :placeholder="$t('Enter OTP')"
              class="mb-4 w-full rounded-md border border-stroke px-4 py-2"
            />
            <NuxtIcon
              name="check"
              class="absolute right-4 top-1/2 -translate-y-[1.25rem] text-24"
              :class="isOtpValid ? 'text-success' : 'text-grey'"
            />
          </div>
          <button
            type="button"
            class="mb-4 w-full rounded-full bg-primary py-2 text-white disabled:cursor-not-allowed disabled:bg-grey"
            :disabled="isPhoneValid && timeLeft === 0 ? false : true"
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
            class="w-full rounded-full bg-success py-2 text-white disabled:cursor-not-allowed disabled:bg-grey"
            :disabled="isOtpValid && isPhoneValid ? false : true"
          >
            {{ $t("Confirm Order") }}
          </button>
        </VeeForm>
      </div>
    </dialog>
  </Teleport>
</template>
