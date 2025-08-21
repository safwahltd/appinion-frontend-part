<script setup></script>
<template>
  <div>
    <h1 class="mb-5 text-xl font-black text-primary">Dashboard</h1>
    <div class="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      <div v-for="n in 9" :key="`${n}`" class="rounded-md p-6 shadow">
        <div class="flex gap-3">
          <div
            class="skeleton flex h-12 w-12 items-center justify-center rounded-full"
          />
          <div>
            <div class="skeleton mb-4 h-4 w-32" />
            <div class="skeleton h-4 w-16" />
          </div>
        </div>
      </div>
    </div>
    <h2 class="mb-5 text-xl font-black text-primary">My Orders</h2>
    <div class="mb-20 overflow-x-auto">
      <LoadingTable />
    </div>
  </div>
</template>
