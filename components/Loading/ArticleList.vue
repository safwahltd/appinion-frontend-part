<template>
  <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
    <div
      v-for="n in 8"
      :key="`${n}`"
      class="overflow-hidden rounded-2xl border border-stroke text-start"
    >
      <div class="skeleton h-[12.5rem] w-full" />
      <div class="p-6">
        <div class="skeleton mb-3 h-4" />
        <div class="skeleton mb-2 h-4" />
        <div class="skeleton mb-2 h-4 w-3/4" />
        <div class="skeleton mb-2 h-4 w-1/2" />
      </div>
    </div>
  </div>
</template>
