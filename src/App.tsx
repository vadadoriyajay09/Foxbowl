import React from "react";
import { Routes, Route } from "react-router-dom";
import { Home } from "./components/Home";
import { ProductDetails } from "./components/ProductDetails";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products/:slug" element={<ProductDetails />} />
    </Routes>
  );
}
