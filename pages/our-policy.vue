<script setup>
const id = computed(() => {
  const { id } = useRoute().query;
  return id;
});
watch(id, () => {
  setTimeout(() => window.scrollTo(0, 0), 200);
});

const { data } = await useServerFetch("/our-policy");
</script>
<template>
  <section v-if="data?.data?.length" class="container mb-10">
    <h1 class="my-8 text-center text-3xl font-semibold text-primary">
      Our Policy
    </h1>
    <div
      v-for="policy in data?.data"
      :key="`${policy.id}`"
      class="collapse collapse-arrow mb-4 border border-stroke bg-white"
    >
      <input
        type="checkbox"
        :name="`my-accordion-${policy.id}`"
        :checked="Number(id) === policy.id ? true : false"
      />
      <div
        class="collapse-title flex items-center p-6 pe-12 text-lg font-semibold text-primary"
      >
        {{ policy.title }}
        <span v-if="policy.title_bn" class="ms-2">
          ({{ policy.title_bn }})
        </span>
      </div>
      <div class="collapse-content grid grid-cols-1 gap-6 px-6 md:grid-cols-2">
        <!-- eslint-disable-next-line vue/no-v-html -->
        <div class="rich-text" v-html="policy.desc" />
        <!-- eslint-disable-next-line vue/no-v-html -->
        <div class="rich-text" v-html="policy.desc_bn" />
      </div>
    </div>
  </section>
  <section v-else class="container mb-10">
    <p>No data found</p>
  </section>
</template>

<style scoped>
.collapse-title::after {
  top: 50%;
}
</style>
