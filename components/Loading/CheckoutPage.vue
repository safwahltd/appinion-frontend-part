<template>
  <section class="container mb-6 mt-4">
    <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
      <!-- address form -->
      <div class="overflow-hidden rounded-2xl bg-white shadow">
        <h1 class="bg-primary p-4 text-center font-semibold text-white">
          {{ $t("Billing & Shipping Information") }}
        </h1>
        <div class="mx-6 mb-4 mt-4 grid grid-cols-2 gap-4">
          <div v-for="x in 4" :key="x">
            <div
              class="skeleton mb-4 flex h-16 cursor-pointer flex-col rounded-2xl border p-4 peer-checked:border-primary peer-checked:bg-purple-900 peer-checked:bg-opacity-5"
            />
          </div>
          <div v-for="x in 6" :key="x">
            <div
              class="skeleton mb-1 flex h-4 cursor-pointer flex-col rounded-2xl border p-4 peer-checked:border-primary peer-checked:bg-purple-900 peer-checked:bg-opacity-5"
            />
          </div>
        </div>
      </div>
      <!-- items list -->
      <div>
        <div class="mb-4 overflow-hidden rounded-2xl bg-white shadow">
          <h2 class="bg-primary p-4 text-center font-semibold text-white">
            {{ $t("Total Items") }}
          </h2>
          <div class="p-6">
            <div v-for="i in 5" :key="i" class="skeleton mb-6 h-14 w-full" />
          </div>
        </div>
        <div
          v-for="j in 3"
          :key="j"
          class="mb-6 overflow-hidden rounded-2xl bg-white shadow"
        >
          <div class="p-4">
            <div class="skeleton h-14 w-full" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
