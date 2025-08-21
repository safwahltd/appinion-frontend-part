export const gotoVariant = (variant, swiper) => {
  // make main slide to variant id
  if (document) {
    const mainSlider = Array.from(
      document.querySelector(".main-swiper").querySelectorAll("[data-variant]"),
    );
    const firstVariantItem = mainSlider.findIndex(
      (element) => element.getAttribute("data-variant") === variant.toString(),
    );

    swiper.slideTo(firstVariantItem);
  }
};
