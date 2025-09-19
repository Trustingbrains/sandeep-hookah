import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Menu } from "lucide-react"; // hamburger icon
import Sidebar from "../Admin/AdminComponent/Slidebar";
import Dashboard from "../Admin/AdminPages/Dashboard";
import Orders from "../Admin/AdminPages/Order";
import Products from "../Admin/AdminPages/Products";
import Customers from "../Admin/AdminPages/Coustomers";
import Settings from "../Admin/AdminPages/Settings";

const AdminPanel = () => {
  const [active, setActive] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/admin/login");
  }, [navigate]);

  const render = () => {
    switch (active) {
      case "dashboard":
        return <Dashboard />;
      case "orders":
        return <Orders />;
      case "products":
        return <Products />;
      case "customers":
        return <Customers />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-white shadow z-20 flex items-center justify-between p-4">
        <button onClick={() => setSidebarOpen(true)}>
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-semibold">Admin Panel</h1>
      </div>

      {/* Sidebar for Desktop */}
      <div className="hidden md:block w-64 bg-white shadow">
        <Sidebar active={active} setActive={setActive} />
      </div>

      {/* Sidebar for Mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 flex">
          <div className="w-64 bg-white shadow-lg">
            <Sidebar active={active} setActive={setActive} />
          </div>
          <div
            className="flex-1 bg-black bg-opacity-40"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 md:ml-64 mt-14 md:mt-0 transition-all duration-300">
        {render()}
      </main>
    </div>
  );
};

export default AdminPanel;
