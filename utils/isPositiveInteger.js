export const isPositiveInteger = (value) => {
  const regex = /^\d+$/;
  return regex.test(value);
};
