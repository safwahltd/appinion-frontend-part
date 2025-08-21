/**
 * Get product variant ID consistently for GA4 tracking
 * Handles different data structures for variants
 * @param {Object} product - Product object
 * @param {string|number} selectedVariantId - Selected variant ID (optional)
 * @returns {string|number|null} - Variant identifier
 */
export const getProductVariantId = (product, selectedVariantId = null) => {
  // If selectedVariantId is provided, use it (for ProductDetails page)
  if (selectedVariantId) {
    return selectedVariantId;
  }

  // For cart items that have product_variant_id directly
  if (product?.product_variant_id) {
    return product.product_variant_id;
  }

  // For ProductSingle component that uses variants array
  if (product?.variants?.length) {
    return product.variants[0]?.id;
  }

  // For ProductDetails component that uses product_variants array
  if (product?.product_variants?.length) {
    return product.product_variants[0]?.id;
  }

  return null;
};
