<script setup>
const shortOfferPopup = ref(false);
const shortOfferTimer = ref(null);

const bigOfferPopup = ref(false);
const bigOfferPopupTimer = ref(null);

const { data: bigOffer } = await useServerFetch("/popup");
const { data: shortOffer } = await useServerFetch("/short-popup");

const shortOfferPopupCookie = useCookie("pop1", {
  expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
});

const bigOfferPopupCookie = useCookie("pop2", {
  expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
});

onMounted(() => {
  if (shortOffer.value?.data?.length) {
    shortOfferTimer.value = setTimeout(() => {
      if (!shortOfferPopupCookie.value) {
        shortOfferPopup.value = true;
      }
      shortOfferPopupCookie.value = 1;
    }, 1000);

    if (shortOffer.value?.data[0]?.duration) {
      setTimeout(() => {
        shortOfferPopup.value = false;
      }, shortOffer.value?.data[0]?.duration * 1000);
    }
  }

  if (bigOffer.value?.data?.length) {
    bigOfferPopupTimer.value = setTimeout(() => {
      if (!bigOfferPopupCookie.value) {
        bigOfferPopup.value = true;
      }
      bigOfferPopupCookie.value = 1;
    }, 1000);
    if (bigOffer.value?.data[0]?.duration) {
      setTimeout(() => {
        bigOfferPopup.value = false;
      }, bigOffer.value?.data[0]?.duration * 1000);
    }
  }
});

onUnmounted(() => {
  shortOfferPopup.value = null;
  bigOfferPopupTimer.value = null;
});
</script>
<template>
  <div>
    <div
      v-if="shortOfferPopup"
      id="shortOfferPopup"
      class="fixed left-0 z-[9999] mb-5 ms-5 mt-auto shadow"
      :class="[
        shortOffer?.data[0]?.display_position === 1
          ? 'bottom-0'
          : 'bottom-1/2 translate-y-1/2',
      ]"
    >
      <button
        class="btn btn-circle btn-ghost btn-sm absolute right-2 top-2 bg-stroke outline-none hover:bg-stroke hover:text-red-500"
        aria-label="close-popup"
        @click="shortOfferPopup = false"
      >
        <NuxtIcon name="close" class="text-24" />
      </button>
      <a :href="shortOffer?.data[0]?.url" target="_blank">
        <NuxtImg
          :preload="!!shortOffer?.data[0]?.img_url"
          width="250"
          height="250"
          :src="shortOffer?.data[0]?.img_url"
          :alt="shortOffer?.data[0]?.title ?? 'Offer'"
          class-name="w-[7rem] md:w-[15.625rem] aspect-square"
          :loading="`eager`"
        />
      </a>
    </div>
    <div
      v-if="bigOfferPopup"
      id="bigOfferPopup"
      class="fixed left-1/2 top-1/2 z-[999] mt-auto flex h-full w-full -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-black bg-opacity-30 shadow"
    >
      <div class="relative">
        <button
          class="btn btn-circle btn-ghost btn-sm absolute right-2 top-2 bg-stroke outline-none hover:bg-stroke hover:text-red-500"
          aria-label="close-popup"
          @click="bigOfferPopup = false"
        >
          <NuxtIcon name="close" class="text-24" />
        </button>
        <a :href="bigOffer?.data[0]?.url" target="_blank">
          <NuxtImg
            :preload="!!bigOffer?.data[0]?.img_url"
            width="1080"
            height="1080"
            :src="bigOffer?.data[0]?.img_url"
            :alt="bigOffer?.data[0]?.title ?? 'Offer'"
            class="aspect-square w-full max-w-[80vw] object-cover md:max-w-[40vw]"
            :loading="`eager`"
          />
        </a>
      </div>
    </div>
  </div>
</template>
