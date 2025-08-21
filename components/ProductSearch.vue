<script setup>
const searchKey = ref("");
const timer = ref(null);

// TODO: Search doesn't work when clicked on search icon; beacase query doesn't change
const searchProducts = (searchKey) => {
  if (timer.value) {
    clearTimeout(timer.value);
  }
  const { query } = useRoute();
  timer.value = setTimeout(() => {
    navigateTo({ path: "/products", query: { ...query, search: searchKey } });
  }, 500);
};

const route = useRoute();
watch(
  () => route.path,
  (newPath) => {
    if (newPath !== "/products") {
      searchKey.value = null;
    }
  },
);
</script>
<template>
  <form
    class="order-last h-[3rem] w-full max-w-full lg:order-none lg:block lg:w-[50%] lg:max-w-[40rem]"
    @submit.prevent
  >
    <label
      class="input input-bordered flex items-center gap-2 rounded-full border border-[#EFEEF8] focus-within:outline-none"
    >
      <input
        v-model="searchKey"
        type="text"
        :placeholder="$t('Search by product')"
        class="w-full"
        @keyup="() => searchProducts(searchKey)"
      />
      <button
        type="button"
        aria-label="search products by name or category"
        @click="() => searchProducts(searchKey)"
      >
        <NuxtIcon
          name="search-line"
          class="cursor-pointer text-24 text-primary"
        />
      </button>
    </label>
  </form>
</template>
