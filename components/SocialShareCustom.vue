<template>
  <div class="flex gap-3">
    <button @click="shareToFacebook">
      <NuxtIcon name="facebook" class="text-24" />
    </button>
    <button @click="shareToLinkedIn">
      <NuxtIcon name="linkedin" class="text-24" />
    </button>
    <button @click="shareToInstagram">
      <NuxtIcon name="instagram" class="text-24" />
    </button>
    <button @click="shareViaEmail">
      <NuxtIcon name="email" class="text-24" />
    </button>
  </div>
</template>

<script setup>
const shareToFacebook = () => {
  const url = window.location.href; // Get the current page URL
  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;

  // Open the Facebook share dialog
  const popup = window.open(facebookShareUrl, "_blank", "width=600,height=400");

  // Check if the popup was blocked
  if (!popup || popup.closed || typeof popup.closed == "undefined") {
    alert("Popup blocked! Please allow popups for this website.");
  }
};
const shareToLinkedIn = () => {
  const url = window.location.href;
  const linkedInShareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}`;
  window.open(linkedInShareUrl, "_blank", "width=600,height=400");
};
const shareToInstagram = () => {
  const url = window.location.href;
  alert(
    `Instagram does not support direct sharing via URL. Please copy the link and share it manually: ${url}`,
  );
};
const shareViaEmail = () => {
  const url = window.location.href;
  const subject = "Check out this page";
  const body = `I found this interesting and thought you might too: ${url}`;
  const mailtoUrl = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoUrl;
};
</script>
