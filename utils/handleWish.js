export const handleWish = async (productId, isWished) => {
  const { unWishlistProduct, wishlistProduct, fetchWishlistClient } =
    useWishlist();
  if (isWished) {
    await unWishlistProduct(productId);
  } else {
    await wishlistProduct(productId);
  }
  await fetchWishlistClient();
};
