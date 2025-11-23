// src/api.js
import axios from "axios";

export const fetchProducts = async () => {
  try {
    const response = await axios.get("https://fakestoreapi.com/products?limit=100");
    return response.data.map(product => ({
      name: product.title,
      inventory: Math.floor(Math.random() * 50) + 1, // Random inventory
      avgSales: Math.floor(Math.random() * 50) + 10, // Random avg sales
      leadTime: Math.floor(Math.random() * 7) + 1,    // Random lead time
    }));
  } catch (error) {
    console.error(error);
    return [];
  }
};
