import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import Cart from "./Cart";

function App() {
  return (
    <Router>
      <div className="App">
        {/* Navbar visible on all pages */}
        <Navbar />

        {/* Page Content */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          {/* You can add more routes later: ProductPage, Checkout, etc */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
