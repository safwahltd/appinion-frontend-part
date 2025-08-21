<script setup>
const scrolledEnough = ref(false);

const scrollOneStep = () => {
  window.scrollTo({
    top: window.scrollY + window.innerHeight,
    behavior: "smooth",
  });
};

const handleScroll = () => {
  scrolledEnough.value = window.scrollY >= window.innerHeight;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>
<template>
  <div class="fixed bottom-4 right-20 z-[99] lg:bottom-14 lg:right-28">
    <button
      v-if="scrolledEnough"
      aria-label="scroll to top"
      class="group z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white text-white shadow-lg transition-all ease-in-out hover:bg-secondary"
      @click="scrollToTop"
    >
      <NuxtIcon
        name="arrow_cool_down"
        class="rotate-x-180 text-24 text-grey group-hover:text-white"
      />
    </button>
    <button
      v-else
      aria-label="scroll down"
      class="group z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white text-white shadow-lg transition-all ease-in-out hover:bg-secondary"
      @click="scrollOneStep"
    >
      <NuxtIcon
        name="arrow_cool_down"
        class="text-24 text-grey group-hover:text-white"
      />
    </button>
  </div>
</template>
