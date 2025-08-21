<script setup>
const modal = ref(null);
const id = ref(null);

const handleYes = () => {
  modal.value.close();
  emit("yes");
};

const emit = defineEmits(["yes"]);
defineExpose({ modal, id });
</script>
<template>
  <Teleport to="body">
    <dialog id="return-order" ref="modal" class="modal">
      <div class="modal-box max-w-[23rem] bg-white p-6">
        <button
          class="btn btn-circle btn-ghost btn-sm absolute right-2 top-2 outline-none"
          aria-label="close-popup"
          @click="modal.close()"
        >
          ✕
        </button>
        <h5 class="mb-4 font-semibold text-primary">
          {{ $t("Are you sure?") }}
        </h5>
        <div class="flex justify-end gap-4 text-white">
          <button class="rounded-md bg-grey px-3 py-1" @click="modal.close()">
            {{ $t("No") }}
          </button>
          <button class="rounded-md bg-primary px-3 py-1" @click="handleYes">
            {{ $t("Yes") }}
          </button>
        </div>
      </div>
    </dialog>
  </Teleport>
</template>
