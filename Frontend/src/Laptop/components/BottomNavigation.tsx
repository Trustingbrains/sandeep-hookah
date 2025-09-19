import React from "react";
import { NavLink } from "react-router-dom";
import { AiFillHome, AiOutlineShoppingCart, AiOutlineUser } from "react-icons/ai";

const navItems = [
  { label: "Home", icon: AiFillHome, to: "/" },
  { label: "My order", icon: AiOutlineShoppingCart, to: "/myorder" },
  { label: "Account", icon: AiOutlineUser, to: "/account" },
];

const BottomNavigation: React.FC = () => {
  return (
    <>
      {/* Page content wrapper */}
      <div className="pb-16 md:pb-0"> 
        {/* 👇 yaha aapka pura content render hoga */}
      </div>

      {/* Bottom Nav (sirf small screens me visible) */}
      <nav
        className="
          fixed bottom-0 left-0 right-0 
          bg-white border-t shadow-md flex justify-around
          py-2 z-50 md:hidden
        "
        role="navigation"
        aria-label="Bottom navigation"
      >
        {navItems.map(({ label, icon: Icon, to }) => (
          <NavLink
            key={label}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center text-xs font-medium px-5 py-2 transition-colors ${
                isActive
                  ? "text-purple-600"
                  : "text-gray-600 hover:text-purple-500 focus:outline-none focus:text-purple-600"
              }`
            }
          >
            <Icon className="w-6 h-6 mb-1" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
};

export default BottomNavigation;
