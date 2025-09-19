import React from "react";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  Settings,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// Props ka type define karna padega
interface SidebarProps {
  active: string;
  setActive: (key: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ active, setActive }) => {
  const navigate = useNavigate();
  const nav = [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "orders", label: "Orders", icon: ShoppingCart },
    { key: "products", label: "Products", icon: Package },
    { key: "customers", label: "Customers", icon: Users },
    { key: "settings", label: "Settings", icon: Settings },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/admin/login");
  };

  return (
    <div className="w-64 bg-white shadow-lg h-screen p-4">
      <h2 className="text-lg font-bold text-blue-600 mb-6">Admin Panel</h2>
      <nav className="space-y-2">
        {nav.map((item) => (
          <button
            key={item.key}
            onClick={() => setActive(item.key)}
            className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition ${
              active === item.key
                ? "bg-blue-50 text-blue-600"
                : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            <item.icon className="h-4 w-4" /> {item.label}
          </button>
        ))}
      </nav>
      <div className="mt-6">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
        >
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
