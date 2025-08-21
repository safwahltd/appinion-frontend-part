export const getProductUnitText = (unitValue, unit) => {
  if (unitValue && unit) {
    return `${unitValue} ${unit}`;
  } else if (unitValue) {
    return `${unitValue}`;
  } else if (unit) {
    return `${unit}`;
  }
  return "";
};
