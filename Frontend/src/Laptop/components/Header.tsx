import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X, MapPin, LogOut } from 'lucide-react';
import img3 from '../../assets/img3.jpeg'
import { BiLogIn } from 'react-icons/bi';

export default function Header() {
  // const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const user = JSON.parse(localStorage.getItem("user"));

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <>
      <header className="bg-gradient-to-r from-black from-[50%] to-[#800080] text-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-600 to-teal-700 rounded-[50%] flex items-center justify-center">
                <img src={img3} className="rounded-[50%] border border-white" />
              </div>
              <span className="text-xl font-bold gradient-text hover:text-teal-600">Hookah</span>
            </Link>

            {/* Location - Desktop */}
            <div className="hidden lg:flex items-center text-sm text-white">
              <MapPin className="w-4 h-4 mr-1" />
              <span>Deliver to: </span>
              <span className="font-medium text-white ml-1">Delhi, 40001</span>
            </div>

            {/* Search Bar - Desktop */}
            <form
              onSubmit={handleSearch}
              className="hidden md:flex flex-1 max-w-lg mx-8"
            >
              <div className="relative w-full text-black">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-900 w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>
            </form>

            {/* Right side buttons */}
            <div className="flex items-center space-x-4">
              {/* Cart */}
              <Link
                to="/cart"
                className="relative p-2 text-white hover:text-teal-600 transition-colors"
              >
                <ShoppingCart className="w-6 h-6" />
              </Link>

              {/* Auth Section */}
              {!isLoggedIn && (
                <>
                  <Link to="/login">
                    <button className="flex items-center space-x-2 hover:text-teal-600 transition-colors">
                      <User className="w-6 h-6" />
                      <span className="hidden sm:inline text-sm">Login</span>
                    </button>
                  </Link>
                </>
              )}

              {isLoggedIn && (
                <>
                  <Link to="/account">
                    <button className="flex items-center space-x-2 hover:text-teal-600 transition-colors">
                       <User className="w-6 h-6" />
                      <span className="hidden sm:inline text-sm">
                        {user?.firstName || "Account"}
                      </span>
                    </button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* 🔹 Search Bar - Mobile (Header ke niche) */}
      <div className="block md:hidden bg-white px-3 py-2 sticky top-16 z-40">
        <form onSubmit={handleSearch} className="w-full">
          <div className="relative w-full text-black">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for products..."
              className="w-full pl-10 pr-4 py-2 border border-gray-900 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
        </form>
      </div>
    </>
  );
}
