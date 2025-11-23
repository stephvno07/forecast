import axios from "axios";

export const fetchProducts = async () => {
  try {
    // Fetch 100 products from a fake store API
    const response = await axios.get("https://fakestoreapi.com/products?limit=100");
    return response.data.map(product => ({
      name: product.title,
      inventory: Math.floor(Math.random() * 50) + 1, // random inventory
      avgSales: Math.floor(Math.random() * 50) + 10, // random weekly sales
      leadTime: Math.floor(Math.random() * 7) + 1, // random days to replenish
      reorder: null,
    }));
  } catch (error) {
    console.error(error);
    return [];
  }
};
