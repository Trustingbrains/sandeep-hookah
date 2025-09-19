import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative text-white  ">
      {/* Smoke Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: "url('/smoke.gif')", // apna smoke gif yaha lagaye
        }}
      ></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black from-[50%] to-[#800080] opacity-95"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-12">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">About Us</h3>
            <p className="text-sm text-gray-300">
              We bring you the finest hookah experience with premium flavors and
              luxury ambience. Enjoy the royal vibe with every puff.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-yellow-400">Home</a></li>
              <li><a href="#" className="hover:text-yellow-400">Menu</a></li>
              <li><a href="#" className="hover:text-yellow-400">Gallery</a></li>
              <li><a href="#" className="hover:text-yellow-400">Contact</a></li>
            </ul>
          </div>

          {/* Flavors */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Popular Flavors</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Mint Breeze</li>
              <li>Double Apple</li>
              <li>Blueberry Chill</li>
              <li>Royal Grape</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <p className="text-sm text-gray-300">📍 123 Royal Street, Delhi</p>
            <p className="text-sm text-gray-300">📞 +91 98765 43210</p>
            <p className="text-sm text-gray-300">✉ info@royalhookah.com</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between">
          {/* Social Icons */}
          <div className="flex space-x-4 text-xl">
            <a href="#" className="hover:text-yellow-400"><FaFacebookF /></a>
            <a href="#" className="hover:text-yellow-400"><FaInstagram /></a>
            <a href="#" className="hover:text-yellow-400"><FaTwitter /></a>
            <a href="#" className="hover:text-yellow-400"><FaYoutube /></a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-400 mt-4 md:mt-0">
            © {new Date().getFullYear()} Royal Hookah Lounge. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
