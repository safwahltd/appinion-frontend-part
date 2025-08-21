<template>
  <table class="table text-center">
    <thead class="bg-primary text-base font-medium text-white">
      <tr>
        <td class="rounded-tl-md">
          <div class="skeleton h-4 w-full" />
        </td>
        <td><div class="skeleton h-4 w-full" /></td>
        <td><div class="skeleton h-4 w-full" /></td>
        <td class="rounded-tr-md">
          <div class="skeleton mx-auto h-4 w-1/3" />
        </td>
      </tr>
    </thead>
    <tbody class="text-[0.875rem] font-normal">
      <tr v-for="x in 10" :key="`${x}`">
        <td :class="{ 'rounded-bl-md': x === 10 }">
          <div class="skeleton h-4 w-full" />
        </td>
        <td>
          <div class="flex items-center gap-2">
            <div class="skeleton h-8 w-8 shrink-0 rounded-full" />
            <div class="skeleton h-4 w-full" />
          </div>
        </td>
        <td><div class="skeleton h-4 w-3/4" /></td>
        <td :class="{ 'rounded-br-md': x === 10 }">
          <div class="flex items-center justify-center gap-2">
            <div class="skeleton h-8 w-8 rounded-md" />
            <div class="skeleton h-8 w-8 rounded-md" />
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
table tbody tr:nth-of-type(2n) {
  background-color: #f4f4f4;
}
</style>
