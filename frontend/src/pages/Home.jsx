import React from "react";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 49.99,
    image: "https://via.placeholder.com/200x200",
    rating: 4,
  },
  {
    id: 2,
    name: "Smartwatch",
    price: 79.99,
    image: "https://via.placeholder.com/200x200",
    rating: 5,
  },
  {
    id: 3,
    name: "Gaming Keyboard",
    price: 59.99,
    image: "https://via.placeholder.com/200x200",
    rating: 4,
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: 29.99,
    image: "https://via.placeholder.com/200x200",
    rating: 3,
  },
  // Add more products
];

const categories = ["Electronics", "Fashion", "Home", "Books", "Toys"];

const Home = () => {
  return (
    <div className="bg-gray-100">
      {/* Hero Banner */}
      <section className="container mx-auto my-6">
        <div className="relative w-full h-64 bg-gray-300 rounded overflow-hidden">
          <img
            src="https://via.placeholder.com/1200x400"
            alt="Hero Banner"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto my-6">
        <h2 className="text-xl font-bold mb-4">Shop by Category</h2>
        <div className="flex space-x-4 overflow-x-auto">
          {categories.map((cat, index) => (
            <div
              key={index}
              className="min-w-[150px] bg-white p-4 rounded shadow text-center cursor-pointer hover:shadow-lg"
            >
              {cat}
            </div>
          ))}
        </div>
      </section>

      {/* Deals of the Day */}
      <section className="container mx-auto my-6">
        <h2 className="text-xl font-bold mb-4">Deals of the Day</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white p-4 rounded shadow hover:shadow-lg transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="mb-4 w-full h-48 object-cover rounded"
              />
              <h4 className="font-semibold text-lg mb-1">{product.name}</h4>
              <p className="text-yellow-500">
                {"⭐".repeat(product.rating)}{" "}
                {"☆".repeat(5 - product.rating)}
              </p>
              <p className="text-gray-700 mb-2">${product.price.toFixed(2)}</p>
              <button className="bg-yellow-400 px-4 py-2 rounded hover:bg-yellow-500 w-full">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended for You */}
      <section className="container mx-auto my-6">
        <h2 className="text-xl font-bold mb-4">Recommended for You</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id + 100}
              className="bg-white p-4 rounded shadow hover:shadow-lg transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="mb-4 w-full h-48 object-cover rounded"
              />
              <h4 className="font-semibold text-lg mb-1">{product.name}</h4>
              <p className="text-yellow-500">
                {"⭐".repeat(product.rating)}{" "}
                {"☆".repeat(5 - product.rating)}
              </p>
              <p className="text-gray-700 mb-2">${product.price.toFixed(2)}</p>
              <button className="bg-yellow-400 px-4 py-2 rounded hover:bg-yellow-500 w-full">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
