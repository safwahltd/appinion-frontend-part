<script setup>
const { imageSrc, imageHighSrc, altText } = defineProps({
  imageSrc: {
    type: String,
    required: true,
  },
  imageHighSrc: {
    type: String,
    required: true,
  },
  altText: {
    type: String,
    required: true,
  },
});

const showZoom = ref(false);
const showLens = ref(false);
const zoomStyle = ref({
  backgroundPosition: "0% 0%",
  backgroundSize: "350%", // Increase the zoom level to 350%
});
const lensStyle = ref({
  position: "absolute",
  width: "150px", // Adjust the size of the lens
  height: "150px", // Adjust the size of the lens
  border: "2px solid #ccc",
  background: "rgba(255, 255, 255, 0.5)",
  pointerEvents: "none",
  transform: "translate(-50%, -50%)",
});

const onMouseMove = (event) => {
  showZoom.value = true;
  showLens.value = true;
  const { offsetX, offsetY, target } = event;
  const { offsetWidth, offsetHeight } = target;
  const posX = (offsetX / offsetWidth) * 100;
  const posY = (offsetY / offsetHeight) * 100;
  zoomStyle.value.backgroundPosition = `${posX}% ${posY}%`;

  // Update lens position
  lensStyle.value.left = `${offsetX}px`;
  lensStyle.value.top = `${offsetY}px`;
};
const onMouseLeave = () => {
  showZoom.value = false;
  showLens.value = false;
};
</script>

<template>
  <div class="image-zoom-container overflow-visible">
    <div
      class="image-container"
      @mousemove="onMouseMove"
      @mouseleave="onMouseLeave"
    >
      <!-- <img :src="imageSrc" class="main-image" /> -->
      <ImageComponent
        width="424"
        height="424"
        :src="imageSrc"
        :alt="altText"
        class-name="w-full aspect-square rounded-2xl mb-4 relative"
      />
      <div v-if="showLens" class="lens" :style="lensStyle" />
      <ClientOnly>
        <Teleport to="#teleports">
          <div
            v-if="showZoom"
            class="zoomed-image shadow-lg"
            :style="{ backgroundImage: `url(${imageHighSrc})`, ...zoomStyle }"
          />
        </Teleport>
      </ClientOnly>
    </div>
  </div>
</template>

<style scoped>
.image-zoom-container {
  position: relative;
  display: flex;
}

.main-image {
  display: block;
  width: 300px; /* Adjust size as needed */
}

.zoomed-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 450px; /* Adjust size as needed */
  height: 450px; /* Adjust size as needed */
  border: 1px solid #ccc;
  background-repeat: no-repeat;
  background-size: 350%; /* Ensure this matches the zoom level */
  z-index: 10;
}

.lens {
  position: absolute;
  pointer-events: none;
  border: 2px solid #000;
  background-color: rgba(255, 255, 255, 0.5);
  width: 150px; /* Adjust size as needed */
  height: 150px; /* Adjust size as needed */
  transform: translate(-50%, -50%);
  z-index: 5;
}
</style>
