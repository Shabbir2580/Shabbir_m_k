import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";

// Global CSS
import "./index.css"; // Tailwind base
import "./App.css";   // Custom overrides

// Main App
import App from "./App.jsx";

// Optionally, create a global context for cart (simplified example)
import { CartProvider } from "./context/CartContext.jsx";

const root = createRoot(document.getElementById("root"));

root.render(
  <StrictMode>
    <CartProvider>
      <Router>
        <App />
      </Router>
    </CartProvider>
  </StrictMode>
);
