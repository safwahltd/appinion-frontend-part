<template>
  <section class="container mb-10">
    <div class="mx-auto rounded-[2.5rem] bg-white p-10 text-center">
      <h3 class="mb-6 text-3xl font-semibold text-primary">
        {{ $t("Offers") }}
      </h3>

      <div class="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <div v-for="n in 3" :key="`${n}`">
          <div className="skeleton w-full aspect-video rounded-3xl" />
        </div>
      </div>
    </div>
  </section>
</template>
