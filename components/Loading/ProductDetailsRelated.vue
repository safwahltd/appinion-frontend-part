<template>
  <div class="col-span-12 overflow-hidden rounded-2xl bg-white lg:col-span-3">
    <div class="bg-primary p-4 text-center font-semibold text-white">
      Related Products
    </div>
    <div class="grid grid-cols-2 gap-8 lg:grid-cols-1">
      <LoadingProduct
        v-for="n in 2"
        :key="`${n}`"
        class-name="border-none hover:border-stroke rounded-none mb-4 sm:w-full"
      />
    </div>
  </div>
</template>
