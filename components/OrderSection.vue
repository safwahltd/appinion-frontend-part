<script setup>
const settings = useSettings();
</script>
<template>
  <section
    v-if="settings?.website_settings?.form_banner_section_on === '1'"
    class="container mb-10"
  >
    <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
      <div
        v-if="settings?.banner_forms?.corporate_logo?.show === '1'"
        class="relative rounded-2xl"
      >
        <NuxtLink
          to="/corporate-order"
          class="inline-block overflow-hidden rounded-2xl shadow"
          target="_blank"
        >
          <ImageComponent
            width="424"
            hight="200"
            :src="settings?.banner_forms?.corporate_logo?.logo"
            :alt="settings?.banner_forms?.corporate_logo?.alt_text"
            class-name="aspect-[424/200] object-cover w-full"
          />
        </NuxtLink>
        <!-- <div class="absolute inset-0 flex flex-col items-center justify-center">
          <h5 class="mb-2 text-xl font-black text-[#E86225]">
            CORPORATE ORDER
          </h5>
          <p class="mx-2 w-fit rounded-[4px] bg-[#FFE3D7] px-2 text-[#FF7575]">
            Get bulk items at reasonable price
          </p>
        </div> -->
      </div>
      <div
        v-if="settings?.banner_forms?.customer_order_logo?.show === '1'"
        class="relative overflow-hidden rounded-2xl"
      >
        <NuxtLink
          to="/customer-order"
          class="inline-block overflow-hidden rounded-2xl shadow"
          target="_blank"
        >
          <ImageComponent
            width="424"
            hight="200"
            :src="settings?.banner_forms?.customer_order_logo?.logo"
            :alt="settings?.banner_forms?.customer_order_logo?.alt_text"
            class-name="aspect-[424/200] object-cover w-full"
          />
        </NuxtLink>
        <!-- <div class="absolute inset-0 flex flex-col items-center justify-center">
          <h5 class="mb-2 text-xl font-black text-[#fff]">Order by picture</h5>
          <p class="mx-2 w-fit rounded-[4px] bg-[#FFE3D7] px-2 text-[#FF7575]">
            Will bring your desired product
          </p>
        </div> -->
      </div>
      <div
        v-if="settings?.banner_forms?.appointment_logo?.show === '1'"
        class="relative overflow-hidden rounded-2xl"
      >
        <NuxtLink
          to="/appointment"
          class="inline-block overflow-hidden rounded-2xl shadow"
          target="_blank"
        >
          <ImageComponent
            width="424"
            hight="200"
            :src="settings?.banner_forms?.appointment_logo?.logo"
            :alt="settings?.banner_forms?.appointment_logo?.alt_text"
            class-name="aspect-[424/200] object-cover w-full"
          />
        </NuxtLink>
        <!-- <div class="absolute inset-0 flex flex-col items-center justify-center">
          <h5 class="mb-2 text-xl font-black text-[#fff]">Appointment</h5>
          <p class="mx-2 w-fit rounded-[4px] bg-[#F3FFF1] px-2 text-[#4CD137]">
            Set a corporate meeting
          </p>
        </div> -->
      </div>
    </div>
  </section>
</template>
