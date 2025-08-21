<template>
  <div class="container text-center">
    <h3 class="mb-6 text-3xl font-semibold text-primary">Customer Reviews</h3>
    <p class="mb-6 text-xl">Recent Rave Reviews from Our Delighted Customers</p>
    <div class="grid grid-cols-3 gap-3">
      <div v-for="n in 3" :key="n" class="skeleton h-[25rem] w-[25rem]" />
    </div>
  </div>
</template>
