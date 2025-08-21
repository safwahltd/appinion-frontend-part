<template>
  <section class="container mb-[5.75rem]">
    <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      <div v-for="n in 4" :key="`${n}`" class="skeleton h-[20rem] w-full" />
    </div>
  </section>
</template>
