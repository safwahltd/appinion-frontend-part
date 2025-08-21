<script setup>
const popup = ref(null);
const videoLink = ref(null);
const { $toast } = useNuxtApp();

defineExpose({
  open() {
    popup.value.showModal();
  },
  setVideoLink(link) {
    if (!link.includes("youtube.com/watch?v=") && !link.includes("youtu.be/")) {
      popup.value.close();
      $toast.error("Invalid Video Link");
    } else {
      videoLink.value = link;
    }
  },
});

const close = () => {
  popup.value.close();
  videoLink.value = null;
};

const getVideoId = (link) => {
  let videoId = null;
  if (link.includes("youtube.com/watch?v=")) {
    const url = new URL(link);
    videoId = url.searchParams.get("v");
  } else if (link.includes("youtu.be/")) {
    videoId = link.split("youtu.be/")[1].split("?")[0];
  }
  return videoId;
};
</script>
<template>
  <dialog ref="popup" class="modal shadow-custom">
    <div class="modal-box relative max-w-[800px] overflow-visible p-0">
      <iframe
        v-if="videoLink"
        width="100%"
        height="450px"
        :src="`https://www.youtube.com/embed/${getVideoId(videoLink)}`"
        title="YouTube video player"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      />
      <div v-else>
        <p>Video Not Found</p>
      </div>
      <button
        role="button"
        aria-label="Close Video Popup"
        class="absolute right-0 top-0 z-[99] flex h-7 w-7 -translate-y-1/2 translate-x-1/2 transform items-center justify-center rounded-full bg-white text-red-500 shadow-custom"
        @click="close"
      >
        <NuxtIcon name="close" class="text-24" />
      </button>
    </div>
  </dialog>
</template>
