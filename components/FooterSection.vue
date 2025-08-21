<script setup>
// const currentYear = new Date().getFullYear();
// const { data } = await useServerFetch("/header-footer-settings/footer_setup");
// const footerConfig = computed(() => {
//   return data.value?.data.reduce((acc, item) => {
//     acc[item.name] = item.payload;
//     return acc;
//   }, {});
// });

const { data: policies } = await useServerFetch("/our-policy");
const translate = useTranslateField();

const settings = useSettings();
</script>
<template>
  <footer class="mt-auto bg-primary py-10 text-white">
    <div class="container mb-6 grid grid-cols-1 gap-6 xl:grid-cols-5">
      <div>
        <NuxtLink to="/">
          <ImageComponent
            width="200"
            height="40"
            :src="settings?.footer_setups?.footer_logo"
            :alt="`safwah mart logo white`"
            class-name="max-w-[12.5rem] aspect-[200/40] mb-3"
          />
        </NuxtLink>
        <!-- <ImageComponent
            v-if="settings?.footer_setups?.footer_logo"
            :src="settings?.footer_setups?.footer_logo"
            alt="Safwah Mart Logo"
            class-name="h-[2.5rem] mb-3"
          /> -->

        <div class="mb-3">
          {{
            translate(
              settings?.company_settings?.company_slogan,
              settings?.company_settings?.company_slogan_bn,
            )
          }}
        </div>
        <div class="mb-3 flex flex-wrap gap-3 text-white">
          <NuxtLink
            v-if="settings?.footer_setups?.facebook_link"
            :to="settings?.footer_setups.facebook_link"
            external
            target="_blank"
            aria-label="Visit Our Facebook Page"
          >
            <NuxtIcon name="facebook" class="text-24 text-white" />
          </NuxtLink>
          <NuxtLink
            v-if="settings?.footer_setups?.youtube_link"
            :to="settings?.footer_setups.youtube_link"
            external
            target="_blank"
            aria-label="Visit Our Youtube Channel"
          >
            <NuxtIcon name="youtube" class="text-24 text-white" />
          </NuxtLink>
          <NuxtLink
            v-if="settings?.footer_setups?.linkdin_link"
            :to="settings?.footer_setups.linkdin_link"
            external
            target="_blank"
            aria-label="Visit Our LinkedIn Account"
          >
            <NuxtIcon name="linkedin" class="text-24 text-white" />
          </NuxtLink>
          <NuxtLink
            v-if="settings?.footer_setups?.instra_link"
            :to="settings?.footer_setups.instra_link"
            external
            target="_blank"
            aria-label="Visit Our Instagram Account"
          >
            <NuxtIcon name="instagram" class="text-24 text-white" />
          </NuxtLink>
          <NuxtLink
            v-if="settings?.footer_setups?.twitter_link"
            :to="settings?.footer_setups.twitter_link"
            external
            target="_blank"
            aria-label="Visit Our Twitter Account"
          >
            <NuxtIcon name="twitter" class="text-24 text-white" />
          </NuxtLink>
          <NuxtLink
            v-if="settings?.footer_setups?.tiktok_link"
            :to="settings?.footer_setups.tiktok_link"
            external
            target="_blank"
            aria-label="Visit Our TikTok Account"
          >
            <NuxtIcon name="tiktok" class="text-24 text-white" />
          </NuxtLink>
          <NuxtLink
            v-if="settings?.footer_setups?.reddit_link"
            :to="settings?.footer_setups.reddit_link"
            external
            target="_blank"
            aria-label="Visit Our Subreddit"
          >
            <NuxtIcon name="reddit" class="text-24 text-white" />
          </NuxtLink>
          <NuxtLink
            v-if="settings?.footer_setups?.pinterest_link"
            :to="settings?.footer_setups.pinterest_link"
            external
            target="_blank"
            aria-label="Visit Pinterest Account"
          >
            <NuxtIcon name="pinterest" class="text-24 text-white" />
          </NuxtLink>
        </div>
        <ImageComponent
          v-if="settings?.footer_setups?.show_cash_on_delivery_logo === '1'"
          width="200"
          height="56"
          :src="settings?.footer_setups?.cash_on_delivery_logo"
          alt="`cash on delivery`"
          class-name="aspect-[200/56] mb-3 max-w-[12.5rem]"
        />
      </div>
      <div class="font-light">
        <h5 class="mb-4 text-lg font-semibold">{{ $t("Contact Us") }}</h5>
        <NuxtLink
          v-if="settings?.footer_setups?.address"
          :to="settings?.website_settings?.google_map_embed_code"
          external
          target="_blank"
        >
          Address: {{ settings?.footer_setups.address }}
        </NuxtLink>
        <p v-if="settings?.footer_setups?.phone_number">
          Phone:
          <a :href="`tel:${settings?.footer_setups.phone_number}`">
            {{ settings?.footer_setups.phone_number }}</a
          >
        </p>
        <p v-if="settings?.footer_setups?.email">
          Mail:
          <a :href="`mailto:${settings?.footer_setups.email}`">{{
            settings?.footer_setups.email
          }}</a>
        </p>
      </div>
      <div>
        <h5 class="mb-4 text-lg font-semibold">{{ $t("Our Policies") }}</h5>
        <ul v-if="policies?.data?.length" class="flex flex-col gap-3">
          <li
            v-for="policy in policies?.data?.slice(0, 5)"
            :key="`${policy.id}`"
          >
            <NuxtLink :to="`/our-policy?id=${policy.id}`">
              {{ translate(policy.title, policy?.title_bn) }}
            </NuxtLink>
          </li>
        </ul>
      </div>
      <div>
        <h5 class="mb-4 text-lg font-semibold">{{ $t("Get Help") }}</h5>
        <ul class="flex flex-col gap-3">
          <li>
            <NuxtLink to="/track-order" target="_blank">
              {{ $t("Track Order") }}
            </NuxtLink>
          </li>
          <!-- <li>Request product</li> -->
          <li>
            <NuxtLink to="/become-supplier" target="_blank">{{
              $t("Become Supplier")
            }}</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/corporate-order" target="_blank">{{
              $t("Wholesale order")
            }}</NuxtLink>
          </li>
          <!-- <li>FAQ</li> -->
        </ul>
      </div>
      <div
        v-if="
          settings?.footer_setups?.show_play_store_logo === '1' ||
          settings?.footer_setups?.show_app_store_logo === '1'
        "
        class="flex flex-col gap-4"
      >
        <h5 class="mb-4 text-lg font-semibold">{{ $t("Download App") }}</h5>

        <NuxtLink
          :to="settings?.footer_setups?.play_store_link"
          target="_blank"
          external
        >
          <ImageComponent
            v-if="settings?.footer_setups.show_play_store_logo === '1'"
            width="144"
            height="43"
            :src="settings?.footer_setups?.play_store_logo"
            class="aspect-[144/43] max-w-[9rem]"
            alt="download from google play store"
          />
        </NuxtLink>

        <NuxtLink
          :to="settings?.footer_setups?.app_store_link"
          target="_blank"
          external
        >
          <ImageComponent
            v-if="settings?.footer_setups.show_app_store_logo === '1'"
            width="144"
            height="48"
            :src="settings?.footer_setups?.app_store_logo"
            class="aspect-[144/48] max-w-[9rem]"
            alt="download from apple store"
          />
        </NuxtLink>
      </div>
    </div>
    <div class="container">
      <ImageComponent
        v-if="settings?.footer_setups?.pay_with_banner?.length"
        width="1320"
        height="155"
        :src="settings?.footer_setups.pay_with_banner"
        alt="Safwah Mart Payment Methods"
        class="mb-6 max-w-full"
      />
      <p class="text-center text-sm">
        <!-- &copy; {{ currentYear }} SAFWAH MART LTD. All Rights Reserved. -->
        {{ settings?.footer_setups?.copyright_text }}
      </p>
    </div>
  </footer>
</template>
