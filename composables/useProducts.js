export const useProducts = () => {
  const products = useState("products", () => []);
  const minPrice = useState("minPrice", () => 0);
  const maxPrice = useState("maxPrice", () => 0);
  const priceRange = useState("priceRange", () => [
    minPrice.value,
    maxPrice.value,
  ]);

  return { products, minPrice, maxPrice, priceRange };
};
