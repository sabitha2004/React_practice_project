import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ProductList from "./components/ProductList";
import CartPage from "./components/CartPage";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="p-3 bg-light">
        <Link to="/" className="me-3">Products</Link>
        <Link to="/cart">Cart</Link>
      </nav>
      <div className="container mt-3">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
