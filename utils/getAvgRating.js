export const getAvgRating = (reviews) => {
  if (!reviews.length) return 0;
  const totalRating = reviews.reduce((acc, review) => acc + review.rating, 0);
  return Math.ceil(totalRating / reviews.length);
};
