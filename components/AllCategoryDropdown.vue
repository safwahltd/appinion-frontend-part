<script setup>
import { ref } from "vue";
import DropdownItem from "./DropdownItem.vue";

const isOpen = ref(false);

// const { data: categories } = await useServerFetch("/categories");

const toggleMenu = () => {
  isOpen.value = !isOpen.value;
};

const route = useRoute();

watch(
  () => route.query,
  () => {
    isOpen.value = false;
  },
);

const categories = useCategories();

onMounted(() => {
  window.addEventListener("click", (e) => {
    if (!e.target.closest(".dropdown")) {
      isOpen.value = false;
    }
  });
});

onUnmounted(() => {
  window.removeEventListener("click", (e) => {
    if (!e.target.closest(".dropdown")) {
      isOpen.value = false;
    }
  });
});
</script>
<template>
  <div class="dropdown">
    <div
      tabindex="0"
      role="button"
      class="flex items-center justify-center gap-3 rounded-full bg-primary px-6 py-2 text-white"
      @click="toggleMenu"
    >
      <NuxtIcon name="menu" class="text-24" />
      {{ $t("All Categories") }}
    </div>

    <transition name="slideDown">
      <ul v-if="isOpen" class="dropdown-menu w-fit rounded-md">
        <DropdownItem
          v-for="item in categories?.data"
          :key="item.id"
          :item="item"
        />
      </ul>
    </transition>
  </div>
</template>

<style scoped>
.dropdown {
  position: relative;
  z-index: 9;
}

.dropdown-menu {
  position: absolute;
  background-color: white;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  z-index: 1;
}

.slideDown-enter-active,
.slideDown-leave-active {
  transition:
    opacity 0.3s ease-in-out,
    visibility 0.3s ease-in-out,
    transform 0.3s ease-in-out;
}

.slideDown-enter-from,
.slideDown-leave-to {
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
}

.slideDown-enter-to,
.slideDown-leave-from {
  opacity: 1;
  visibility: visible;
  transform: translateY(0px);
}
</style>
