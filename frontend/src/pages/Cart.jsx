import React, { useState } from "react";
import { TrashIcon } from "@heroicons/react/outline";

const Cart = () => {
  // Sample cart items
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Wireless Headphones",
      price: 49.99,
      quantity: 1,
      image: "https://via.placeholder.com/100",
      rating: 4,
    },
    {
      id: 2,
      name: "Smartwatch",
      price: 79.99,
      quantity: 2,
      image: "https://via.placeholder.com/100",
      rating: 5,
    },
  ]);

  // Handle quantity change
  const handleQuantityChange = (id, newQuantity) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Remove item
  const handleRemove = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="container mx-auto py-6 px-4">
      <h2 className="text-3xl font-bold mb-6">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-gray-700">Your cart is empty.</p>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Cart Items */}
          <div className="flex-1 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center bg-white p-4 rounded shadow"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded mb-2 sm:mb-0 sm:mr-4"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-yellow-500">
                    {"⭐".repeat(item.rating)}{" "}
                    {"☆".repeat(5 - item.rating)}
                  </p>
                  <p className="text-gray-700 mt-1">${item.price.toFixed(2)}</p>
                  {/* Quantity Selector */}
                  <div className="mt-2 flex items-center space-x-2">
                    <label>Qty:</label>
                    <select
                      value={item.quantity}
                      onChange={(e) =>
                        handleQuantityChange(item.id, parseInt(e.target.value))
                      }
                      className="p-1 border rounded"
                    >
                      {[...Array(10).keys()].map((n) => (
                        <option key={n + 1} value={n + 1}>
                          {n + 1}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                {/* Remove Button */}
                <button
                  onClick={() => handleRemove(item.id)}
                  className="mt-2 sm:mt-0 text-red-500 hover:text-red-700"
                >
                  <TrashIcon className="w-6 h-6" />
                </button>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="w-full lg:w-1/3 bg-white p-4 rounded shadow">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>
            <div className="flex justify-between mb-2">
              <span>Items ({cartItems.length})</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-semibold text-lg border-t pt-2">
              <span>Total</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <button className="mt-4 w-full bg-yellow-400 hover:bg-yellow-500 text-black py-2 rounded font-bold">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
