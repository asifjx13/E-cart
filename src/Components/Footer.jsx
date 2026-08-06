import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
  <footer className="bg-black text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            <i className="fa-solid fa-spray-can-sparkles me-2"></i>
            Al Rayyan Perfumes
          </h2>
          <p className="text-sm leading-7">
            Discover timeless fragrances crafted for every occasion.
            Luxury perfumes that leave a lasting impression.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>

            <li>
              <Link to="/wishlist" className="hover:text-white">
                Wishlist
              </Link>
            </li>

            <li>
              <Link to="/cart" className="hover:text-white">
                Cart
              </Link>
            </li>

            <li>
              <Link to="/" className="hover:text-white">
                New Arrivals
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">
            Customer Support
          </h3>

          <ul className="space-y-3">
            <li>Email: support@alrayyan.com</li>
            <li>Phone: +91 98765 43210</li>
            <li>Shipping Policy</li>
            <li>Returns & Refunds</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">
            Follow Us
          </h3>

          <div className="flex gap-4 text-2xl">
            <a href="#">
              <i className="fa-brands fa-facebook hover:text-blue-500"></i>
            </a>

            <a href="#">
              <i className="fa-brands fa-instagram hover:text-pink-500"></i>
            </a>

            <a href="#">
              <i className="fa-brands fa-x-twitter hover:text-white"></i>
            </a>

            <a href="#">
              <i className="fa-brands fa-youtube hover:text-red-500"></i>
            </a>
          </div>

          <p className="mt-6 text-sm">
            Subscribe to receive updates about our latest fragrances and
            exclusive offers.
          </p>

          <div className="flex mt-4">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 p-2 rounded-l bg-white text-black outline-none"
            />

            <button className="bg-red-600 px-4 rounded-r hover:bg-red-700 text-white">
              Subscribe
            </button>
          </div>
        </div>

      </div>

      <hr className="border-gray-700" />

      <div className="text-center py-5 text-sm text-gray-400">
        © 2026 Al Rayyan Perfumes. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;