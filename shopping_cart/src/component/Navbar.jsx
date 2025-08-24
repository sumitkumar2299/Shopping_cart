import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      {/* Logo / Brand */}
      <h1 className="text-2xl font-bold text-blue-600 tracking-wide">
        Shopping Cart
      </h1>

      {/* Links */}
      <div className="space-x-6">
        <Link
          to="/"
          className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
        >
          Home
        </Link>
        <Link
          to="/cart"
          className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
        >
          Cart
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
