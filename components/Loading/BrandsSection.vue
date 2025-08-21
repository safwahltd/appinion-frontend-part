<template>
  <section class="container mb-10">
    <div class="mx-auto rounded-[2.5rem] bg-white p-10 text-center">
      <h3 class="mb-6 text-3xl font-semibold text-primary">Our Brands</h3>
      <p class="mb-6 text-xl">
        World-Renowned Beauty Brands Delivered to Your Doorstep
      </p>

      <div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        <div v-for="x in 12" :key="`${x}`" class="relative">
          <div
            class="skeleton aspect-square w-full rounded-2xl border border-stroke"
          />
        </div>
      </div>
    </div>
  </section>
</template>
