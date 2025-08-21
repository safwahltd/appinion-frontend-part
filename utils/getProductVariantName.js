/**
 * Get product variant name consistently
 * Handles different data structures for variants
 * @param {Object} product - Product object
 * @param {string|number} selectedVariantId - Selected variant ID
 * @returns {string|null} - Variant name
 */
export const getProductVariantName = (product, selectedVariantId) => {
  if (!product || !selectedVariantId) {
    return null;
  }

  // Check product_variants array first (ProductDetails page structure)
  if (product?.product_variants?.length) {
    const variant = product.product_variants.find((variant) => {
      return variant.id === selectedVariantId;
    });
    return variant?.name || null;
  }

  // Check variants array (ProductSingle component structure)
  if (product?.variants?.length) {
    const variant = product.variants.find((variant) => {
      return variant.id === selectedVariantId;
    });
    return variant?.name || null;
  }

  return null;
};
