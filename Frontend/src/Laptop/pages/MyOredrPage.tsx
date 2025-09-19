import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import {
  Package,
  Clock,
  MapPin,
  CreditCard,
  X,
  CheckCircle,
} from "lucide-react";

interface Order {
  id: number;
  address: string;
  payment_method: string;
  status: string;
  items: { product_id: number; quantity: number }[];
  createdAt: string;
}

const MyOrdersPage: React.FC = () => {
  const { user, token } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/order/${user?.id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setOrders(res.data);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user?.id, token]);

  // ✅ Cancel Order Function
  const handleCancelOrder = async (orderId: number) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;

    try {
      await axios.delete(`http://localhost:8000/api/order/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // frontend se bhi order remove kar do
      setOrders((prev) => prev.filter((o) => o.id !== orderId));
      setSelectedOrder(null);
    } catch (err) {
      console.error("Failed to cancel order:", err);
      alert("Failed to cancel order. Try again!");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-lg">Loading orders...</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-lg font-medium">You have no orders yet.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h2 className="text-2xl font-bold text-center mb-6">My Orders</h2>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white shadow-md rounded-2xl p-4 flex flex-col justify-between"
          >
            {/* Order Header */}
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-500">
                Order ID: #{order.id}
              </span>
              <span
                className={`text-xs font-semibold px-3 py-1 rounded-full ${
                  order.status === "pending"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {order.status}
              </span>
            </div>

            {/* Short Address */}
            <div className="flex items-center text-gray-700 mb-2">
              <MapPin size={18} className="mr-2 text-blue-500" />
              <span className="text-sm truncate max-w-[200px]">
                {order.address}
              </span>
            </div>

            {/* Payment */}
            <div className="flex items-center text-gray-700 mb-2">
              <CreditCard size={18} className="mr-2 text-green-600" />
              <span className="text-sm">{order.payment_method}</span>
            </div>

            {/* Date */}
            <div className="flex items-center text-gray-500 text-sm mb-3">
              <Clock size={16} className="mr-2" />
              {new Date(order.createdAt).toLocaleString()}
            </div>

            {/* Button */}
            <button
              onClick={() => setSelectedOrder(order)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2 text-sm font-medium transition"
            >
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* ✅ Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-2xl shadow-lg w-full max-w-lg p-6 relative">
            {/* Close Button */}
            <button
              onClick={() => setSelectedOrder(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
            >
              <X size={22} />
            </button>

            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Package className="text-blue-600" />
              Order Details
            </h3>

            <p className="text-sm text-gray-500 mb-2">
              Order ID: #{selectedOrder.id}
            </p>

            <div className="mb-3 flex items-center gap-2">
              {selectedOrder.status === "pending" ? (
                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-medium">
                  Pending
                </span>
              ) : (
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                  <CheckCircle size={14} /> Completed
                </span>
              )}
            </div>

            <div className="flex items-center mb-3">
              <MapPin size={18} className="mr-2 text-blue-500" />
              <span className="text-sm">{selectedOrder.address}</span>
            </div>

            <div className="flex items-center mb-3">
              <CreditCard size={18} className="mr-2 text-green-600" />
              <span className="text-sm">{selectedOrder.payment_method}</span>
            </div>

            <div className="flex items-center mb-3 text-gray-600 text-sm">
              <Clock size={16} className="mr-2" />
              {new Date(selectedOrder.createdAt).toLocaleString()}
            </div>

            <h4 className="font-semibold text-gray-800 mb-2">Items:</h4>
            <ul className="list-disc ml-6 text-gray-700 text-sm mb-4">
              {selectedOrder.items.map((item, i) => (
                <li key={i}>
                  Product ID: {item.product_id} — Qty: {item.quantity}
                </li>
              ))}
            </ul>

            {/* ✅ Close + Cancel Buttons */}
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-4 py-2 bg-gray-400 hover:bg-gray-600 rounded-lg text-sm font-medium transition"
              >
                Close
              </button>
              <button
                onClick={() => handleCancelOrder(selectedOrder.id)}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition"
              >
                Cancel Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyOrdersPage;
