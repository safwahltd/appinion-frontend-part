// composables/useDiscountBannerText.js
export function useDiscountBannerText(product) {
  const { locale, n } = useI18n();

  const discountText = {
    "save-percentage": `Save {x}%`,
    "save-tk": "Save Tk {x}",
    "discount-percentage": "{x}% OFF",
    "discount-tk": "{x} Tk OFF",
  };

  const discountTextBn = {
    "save-percentage": `সেভ {x}%`,
    "save-tk": "সেভ ৳{x}",
    "discount-percentage": "{x}% অফ",
    "discount-tk": "{x} ৳অফ",
  };

  const discountBannerText = computed(() => {
    if (!product?.discount_banner || !product?.discount_value) return null;

    const discountValue =
      locale.value === "bn"
        ? n(Number(product.discount_value), "decimal")
        : product.discount_value;

    const textTemplate =
      locale.value === "bn"
        ? discountTextBn[product.discount_banner]
        : discountText[product.discount_banner];

    return textTemplate.replace("{x}", discountValue);
  });

  return { discountBannerText };
}
