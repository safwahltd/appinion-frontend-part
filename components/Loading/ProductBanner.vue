<template>
  <section class="relative mb-6">
    <div class="grid grid-cols-4 gap-6">
      <LoadingProduct v-for="x in 4" :key="`${x}`" />
    </div>
  </section>
</template>
