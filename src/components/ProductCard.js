import React from "react";

export default function ProductCard({ product }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: 8,
      padding: 15,
      marginBottom: 15,
      backgroundColor: "#f9f9f9",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
    }}>
      <h4 style={{ marginBottom: 5 }}>{product.name}</h4>
      <p style={{ margin: 2 }}>Inventory: {product.inventory}</p>
      <p style={{ margin: 2 }}>Avg Sales/Week: {product.avgSales}</p>
      <p style={{ margin: 2 }}>Lead Time (days): {product.leadTime}</p>
      <p style={{ margin: 2 }}>
        Suggestion: <strong style={{ color: product.reorder === "Reorder" ? "red" : "green" }}>
          {product.reorder || "—"}
        </strong>
      </p>
    </div>
  );
}
