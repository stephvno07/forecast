// src/components/ProductCard.js
import React from "react";

export default function ProductCard({ product }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      padding: "10px",
      marginBottom: "10px",
      borderRadius: "8px"
    }}>
      <h4>{product.name}</h4>
      <p>Inventory: {product.inventory}</p>
      <p>Avg Sales/Week: {product.avgSales}</p>
      <p>Lead Time (days): {product.leadTime}</p>
      <p>Suggestion: <strong>{product.reorder}</strong></p>
    </div>
  );
}
