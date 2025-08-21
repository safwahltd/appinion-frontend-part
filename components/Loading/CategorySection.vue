<template>
  <section class="container mx-auto">
    <div class="rounded-[2.5rem] bg-white p-10 text-center">
      <h2 class="mb-6 text-3xl font-semibold text-primary">
        {{ $t("Shop By Category") }}
      </h2>
      <p class="mb-6 text-xl">
        {{ $t("Discover and indulge in the products you love.") }}
      </p>
      <div class="mb-6 grid grid-cols-2 gap-6 md:grid-cols-4 xl:grid-cols-6">
        <div
          v-for="n in 12"
          :key="`${n}`"
          class="category relative overflow-hidden rounded-2xl border border-[#EFEEF8]"
        >
          <!-- <ImageComponent
            src="/placeholder.png"
            alt="placeholder"
            className="rounded-2xl max-w-full aspect-square object-cover"
          /> -->
          <div class="skeleton aspect-square max-w-full rounded-2xl" />
        </div>
      </div>
    </div>
  </section>
</template>

<style>
@media only screen and (max-width: 767px) {
  .category:nth-of-type(n + 5) {
    display: none;
  }
}
.category-name {
  background: radial-gradient(
    231% 135.8% at 0.9% 2.98%,
    rgba(255, 255, 255, 0.4) 0%,
    rgba(255, 255, 255, 0) 100%
  );
  backdrop-filter: blur(21px);
}
</style>
