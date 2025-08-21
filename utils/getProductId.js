/**
 * Get product ID consistently for GA4 tracking
 * Priority: product_id → id
 * @param {Object} product - Product object
 * @returns {string|number} - Product identifier
 */
export const getProductId = (product) => {
  return product?.product_id || product?.id;
};
