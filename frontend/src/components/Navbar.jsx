import React, { useState } from "react";
import { MenuIcon, XIcon, ShoppingCartIcon, ChevronDownIcon } from "@heroicons/react/outline";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountDropdown, setAccountDropdown] = useState(false);
  const [categoryDropdown, setCategoryDropdown] = useState(false);

  const categories = ["All", "Electronics", "Fashion", "Home", "Books", "Toys"];

  return (
    <header className="bg-blue-600 text-white shadow">
      {/* Top Navbar */}
      <div className="container mx-auto flex items-center justify-between py-2 px-4">
        {/* Logo */}
        <div className="text-2xl font-bold cursor-pointer">MyStore</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          {/* Account Dropdown */}
          <div className="relative">
            <button
              onClick={() => setAccountDropdown(!accountDropdown)}
              className="flex items-center hover:text-gray-200 focus:outline-none"
            >
              Account
              <ChevronDownIcon className="w-4 h-4 ml-1" />
            </button>
            {accountDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow-lg z-50">
                <a href="#" className="block px-4 py-2 hover:bg-gray-100">Sign In</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-100">Orders</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-100">Lists</a>
              </div>
            )}
          </div>

          <a href="#" className="hover:text-gray-200">Orders</a>

          <a href="#" className="relative flex items-center hover:text-gray-200">
            Cart
            <ShoppingCartIcon className="w-5 h-5 ml-1"/>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">3</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="focus:outline-none">
            {mobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-blue-700 px-4 pb-4 space-y-2">
          <button
            onClick={() => setAccountDropdown(!accountDropdown)}
            className="flex items-center w-full justify-between hover:text-gray-200"
          >
            Account
            <ChevronDownIcon className="w-4 h-4" />
          </button>
          {accountDropdown && (
            <div className="pl-4 space-y-1">
              <a href="#" className="block hover:text-gray-200">Sign In</a>
              <a href="#" className="block hover:text-gray-200">Orders</a>
              <a href="#" className="block hover:text-gray-200">Lists</a>
            </div>
          )}
          <a href="#" className="block hover:text-gray-200">Orders</a>
          <a href="#" className="block relative hover:text-gray-200">
            Cart
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">3</span>
          </a>
        </div>
      )}

      {/* Search Bar */}
      <div className="bg-blue-500 p-4">
        <div className="container mx-auto flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4">
          {/* Category Dropdown */}
          <div className="relative w-full md:w-auto">
            <button
              onClick={() => setCategoryDropdown(!categoryDropdown)}
              className="flex items-center justify-between w-full p-2 bg-white text-black rounded-l focus:outline-none"
            >
              Categories
              <ChevronDownIcon className="w-4 h-4 ml-1" />
            </button>
            {categoryDropdown && (
              <div className="absolute z-50 bg-white text-black mt-1 w-full rounded shadow-lg max-h-60 overflow-y-auto">
                {categories.map((cat, idx) => (
                  <button
                    key={idx}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-200"
                    onClick={() => setCategoryDropdown(false)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          <input
            type="text"
            placeholder="Search products..."
            className="p-2 flex-1 rounded-none w-full md:w-auto"
          />
          <button className="bg-yellow-400 px-4 py-2 rounded-r hover:bg-yellow-500 w-full md:w-auto">Search</button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
