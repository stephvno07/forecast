import React, { useState, useEffect } from "react";
import * as tf from "@tensorflow/tfjs";
import axios from "axios";
import "./App.css";

export default function InventoryPredictor() {
  const [products, setProducts] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(false); // loading state

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("https://fakestoreapi.com/products");
        const productsWithData = response.data.map((product) => ({
          ...product,
          currentInventory: Math.floor(Math.random() * 100),
          avgSales: Math.floor(Math.random() * 50),
          leadTime: Math.floor(Math.random() * 7) + 1,
        }));
        setProducts(productsWithData);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();
  }, []);

  const handlePredict = async () => {
    setLoading(true); // start loading
    const trainingData = tf.tensor2d([
      [20, 50, 3],
      [5, 30, 5],
      [15, 40, 4],
      [8, 60, 2],
    ]);
    const outputData = tf.tensor2d([[0], [1], [0], [1]]);

    const model = tf.sequential();
    model.add(tf.layers.dense({ inputShape: [3], units: 8, activation: "relu" }));
    model.add(tf.layers.dense({ units: 1, activation: "sigmoid" }));

    model.compile({ optimizer: "adam", loss: "binaryCrossentropy", metrics: ["accuracy"] });
    await model.fit(trainingData, outputData, { epochs: 200, shuffle: true });

    const productPredictions = await Promise.all(
      products.map(async (p) => {
        const input = tf.tensor2d([[p.currentInventory, p.avgSales, p.leadTime]]);
        const result = model.predict(input);
        const value = (await result.data())[0];
        return { ...p, prediction: value > 0.5 ? "Reorder" : "No Reorder" };
      })
    );

    setPredictions(productPredictions);
    setLoading(false); // stop loading
  };

  return (
    <div className="container">
      <h1>Inventory Reorder Predictor</h1>
      <button className="predict-btn" onClick={handlePredict} disabled={loading}>
        {loading ? "Predicting..." : "Predict Reorders"}
      </button>

      {loading && <p className="loading-text">Please wait, model is predicting...</p>}

      {predictions.length > 0 && (
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Inventory</th>
              <th>Avg Sales</th>
              <th>Lead Time (days)</th>
              <th>Prediction</th>
            </tr>
          </thead>
          <tbody>
            {predictions.map((p) => (
              <tr key={p.id} className={p.prediction === "Reorder" ? "reorder-row" : "ok-row"}>
                <td>{p.title}</td>
                <td>{p.currentInventory}</td>
                <td>{p.avgSales}</td>
                <td>{p.leadTime}</td>
                <td>{p.prediction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
