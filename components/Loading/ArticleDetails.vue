<template>
  <section class="container mb-[5rem] grid grid-cols-1 gap-6 lg:grid-cols-3">
    <div class="overflow-hidden rounded-2xl lg:col-span-2">
      <div class="skeleton h-[25rem] w-full" />
      <div class="bg-white p-10">
        <div class="mb-4 flex">
          <div class="skeleton h-10 w-full" />
        </div>
        <div class="skeleton h-40" />
        <LoadingProductBanner class="my-8" />

        <div class="skeleton mb-8 h-6 w-full" />
        <div class="skeleton h-40" />
      </div>
    </div>
    <div class="overflow-hidden rounded-2xl lg:col-span-1">
      <div class="mb-6 overflow-hidden rounded-2xl bg-white">
        <div
          class="bg-primary p-4 text-center text-lg font-semibold text-white"
        >
          Related Articles
        </div>
        <div class="p-6">
          <div
            v-for="n in 3"
            :key="`${n}`"
            class="mb-6 overflow-hidden rounded-2xl border border-stroke text-start"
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
      </div>
    </div>
  </section>
</template>
