// src/components/Dashboard.js
import React, { useEffect, useState } from "react";
import * as tf from "@tensorflow/tfjs";
import ProductCard from "./ProductCard";
import { fetchProducts } from "../api";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [model, setModel] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      const data = await fetchProducts();
      setProducts(data);
    };
    loadProducts();

    // Build model
    const m = tf.sequential();
    m.add(tf.layers.dense({ inputShape: [3], units: 8, activation: "relu" }));
    m.add(tf.layers.dense({ units: 1, activation: "sigmoid" }));
    m.compile({ optimizer: "adam", loss: "binaryCrossentropy", metrics: ["accuracy"] });
    setModel(m);
  }, []);

  const handlePredictAll = async () => {
    if (!model) return;

    const trainingData = tf.tensor2d([
      [20, 50, 3],
      [5, 30, 5],
      [15, 40, 4],
      [8, 60, 2],
    ]);
    const outputData = tf.tensor2d([[0], [1], [0], [1]]);

    await model.fit(trainingData, outputData, { epochs: 200, shuffle: true });

    const updatedProducts = await Promise.all(products.map(async (p) => {
      const input = tf.tensor2d([[p.inventory, p.avgSales, p.leadTime]]);
      const result = model.predict(input);
      const value = (await result.data())[0];
      return { ...p, reorder: value > 0.5 ? "Reorder" : "No Reorder" };
    }));

    setProducts(updatedProducts);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Inventory Dashboard</h2>
      <button onClick={handlePredictAll} style={{ marginBottom: "20px" }}>Predict Reorder</button>
      {products.map((p, index) => (
        <ProductCard key={index} product={p} />
      ))}
    </div>
  );
}
