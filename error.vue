<script setup>
defineProps({
  error: {
    type: Object,
    required: true,
  },
});

const handleClearError = () => clearError({ redirect: "/" });
</script>
<template>
  <div class="flex min-h-screen w-full flex-col items-center justify-center">
    <h1 class="mb-4 text-4xl">{{ error?.statusCode }}</h1>
    <p class="mb-6 text-xl">{{ error?.message }}</p>
    <button
      aria-label="Back to Homepage"
      class="btn bg-primary text-white hover:bg-primary hover:text-white"
      @click="handleClearError"
    >
      Back to Homepage
    </button>
  </div>
</template>
