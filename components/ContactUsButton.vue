<script setup>
const showMenu = ref(false);
const settings = useSettings();
</script>
<template>
  <div class="fixed bottom-4 right-4 z-[99] lg:bottom-14 lg:right-14">
    <button
      v-if="!showMenu"
      aria-label="contact us"
      class="absolute bottom-0 right-0 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-all ease-in hover:bg-secondary"
      @click="showMenu = true"
    >
      <NuxtIcon name="chat" class="text-24" />
    </button>

    <div
      v-if="showMenu"
      aria-label="close contact us menu"
      role="button"
      class="fixed inset-0 -z-[3] bg-black bg-opacity-60"
      @click.self="showMenu = false"
    >
      &nbsp;
    </div>

    <transition name="menu-transition">
      <div v-show="showMenu" class="relative -z-[1] transition-all ease-in">
        <div class="mb-4 flex flex-col gap-4">
          <NuxtLink
            v-if="settings?.contact_settings?.messenger_option === '1'"
            class="flex w-full items-center justify-end gap-4"
            to="https://m.me/103044688997018"
            :external="true"
            target="_blank"
          >
            <span class="text-white">Messenger</span>
            <NuxtImg
              format="avif,webp"
              width="48"
              height="48"
              src="/icons/messenger.svg"
              class="h-12 w-12"
            />
          </NuxtLink>
          <NuxtLink
            v-if="settings?.contact_settings?.whatsapp_option === '1'"
            class="flex w-full items-center justify-end gap-4"
            to=" https://wa.me/8801321220404"
            :external="true"
            target="_blank"
          >
            <span class="text-white">Whatsapp</span>
            <NuxtImg
              format="avif,webp"
              width="48"
              height="48"
              src="/icons/whatsapp.svg"
              class="h-12 w-12"
            />
          </NuxtLink>
          <NuxtLink
            v-if="settings?.contact_settings?.twak_option === '1'"
            class="flex w-full items-center justify-end gap-4"
            to="https://tawk.to/chat/6326c25a37898912e969d53b/1gd7mecsq"
            :external="true"
            target="_blank"
          >
            <span class="text-white">Tawk</span>
            <NuxtImg
              format="avif,webp"
              width="48"
              height="48"
              src="/icons/tawk.svg"
              class="h-12 w-12"
            />
          </NuxtLink>
          <NuxtLink
            v-if="settings?.contact_settings?.contact_us_option === '1'"
            class="flex w-full items-center justify-end gap-4"
            to="/contact-us"
            target="_blank"
            @click="showMenu = false"
          >
            <span class="text-white">Contact Us</span>
            <NuxtImg
              format="avif,webp"
              width="48"
              height="48"
              src="/icons/contact-us.svg"
              class="h-12 w-12"
            />
          </NuxtLink>
        </div>
      </div>
    </transition>

    <button
      v-show="showMenu"
      class="z-10 ms-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg"
      @click="showMenu = false"
    >
      <NuxtIcon name="close" class="text-24" />
    </button>
  </div>
</template>

<style scoped>
.menu-transition-enter-active,
.menu-transition-leave-active {
  transition:
    opacity 0.5s,
    transform 0.5s;
}
.menu-transition-enter-from,
.menu-transition-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
.menu-transition-enter-to,
.menu-transition-leave-from {
  opacity: 1;
  transform: translateY(0);
}
</style>
