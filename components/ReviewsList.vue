<script setup>
const { data: customerReviews } = await useServerFetch(
  `/testimonial-review/0/0`,
);

useSeoMeta({
  title: "Customer Reviews",
});
</script>
<template>
  <section v-if="customerReviews?.data?.length" class="container mb-10">
    <div class="mx-auto rounded-[2.5rem] bg-white p-10 text-center">
      <h3 class="mb-3 text-xl font-semibold text-primary sm:mb-6 sm:text-3xl">
        {{ $t("Customer Reviews") }}
      </h3>
      <p class="mb-6 text-base sm:text-xl">
        {{ $t("Recent Rave Reviews from Our Delighted Customers") }}
      </p>
      <div class="mb-6 grid grid-cols-1 gap-6 text-start md:grid-cols-3">
        <ImageComponent
          v-for="review in customerReviews?.data"
          :key="`${review.id}`"
          width="400"
          height="400"
          class-name="w-full aspect-square rounded-2xl"
          :src="review?.img_url"
          :alt="`Safwah Mart Customer Review`"
        />
      </div>
    </div>
  </section>
</template>
