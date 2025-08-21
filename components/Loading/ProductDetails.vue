<template>
  <div class="col-span-12 mb-2">
    <div class="skeleton py-4" />
  </div>
  <div class="col-span-12 grid grid-cols-9 gap-6 lg:col-span-9">
    <div class="col-span-9 self-start md:col-span-4">
      <div class="skeleton mb-4 aspect-square w-[26.5rem] max-w-full" />
      <div class="flex gap-4">
        <div
          v-for="n in 4"
          :key="`${n}`"
          class="skeleton aspect-square w-full md:max-w-[5.875rem]"
        />
      </div>
    </div>
    <div
      class="col-span-9 self-start rounded-2xl border border-stroke bg-white p-6 md:col-span-5"
    >
      <div class="skeleton mb-3 h-4 max-w-full" />
      <div class="skeleton mb-3 h-4 w-24 max-w-full" />
      <div class="skeleton mb-3 h-4 w-48 max-w-full" />
      <div class="skeleton mb-3 h-4 w-96 max-w-full" />
      <div class="skeleton mb-3 h-4 w-12 max-w-full" />
      <div class="skeleton mb-3 h-4 w-24 max-w-full" />

      <div class="skeleton mb-3 h-4 w-24 max-w-full" />
      <div class="skeleton mb-4 h-4 max-w-full" />
      <div class="skeleton mb-4 h-4 max-w-full" />
      <div class="skeleton mb-4 h-4 max-w-full" />

      <div class="skeleton mb-3 h-4 w-24 max-w-full" />
      <div class="skeleton mb-4 h-4 max-w-full" />
      <div class="skeleton mb-4 h-4 max-w-full" />
      <div class="skeleton mb-4 h-4 max-w-full" />

      <div class="flex w-full gap-4">
        <div class="skeleton h-12 flex-1" />
        <div class="skeleton h-12 flex-1" />
      </div>
      <div
        class="skeleton mb-4 flex flex-wrap items-start gap-2 sm:flex-row sm:items-center"
      />
      <!-- <div class="skeleton"/> -->
    </div>
    <div class="col-span-9">
      <div class="skeleton h-60" />
    </div>
  </div>
</template>
