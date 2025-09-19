import React, { useMemo, useState, useEffect } from "react";
import axios from "axios";
import {
  ChevronRight,
  X,
  Users,
  Clock,
  IndianRupee,
  MapPin,
  Search,
} from "lucide-react";

interface OrderItem {
  id: number;
  product: string;
  quantity: number;
  price: number;
}
interface Order {
  id: number;
  user: string;
  status: "pending" | "shipped" | "delivered" | "cancelled";
  total: number;
  createdAt: string;
  address: string;
  items: OrderItem[];
  payment_method: string;
}

const Orders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"all" | Order["status"]>("all");
  const [selected, setSelected] = useState<Order | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/order/get");
        console.log(res);
        setOrders(res.data);
      } catch (err) {
        setError("Failed to load orders.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const filtered = useMemo(
    () =>
      orders.filter((o) => {
        const matchQ =
          q.trim() === "" ||
          o.user.toLowerCase().includes(q.toLowerCase()) ||
          String(o.id).includes(q);
        const matchS = status === "all" || o.status === status;
        return matchQ && matchS;
      }),
    [q, status, orders]
  );

  if (loading) return <div>Loading orders...</div>;
  if (error) return <div className="text-red-600">{error}</div>;

  return (
    <div className="space-y-4">
      {/* Search + Filter */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search orders..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full rounded-xl border py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as any)}
          className="rounded-xl border px-3 py-2 text-sm"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto rounded-2xl border bg-white shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-600">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => (
              <tr key={o.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3">{o.id}</td>
                <td className="px-4 py-3">{o.user}</td>
                <td className="px-4 py-3 capitalize">{o.status}</td>
                <td className="px-4 py-3">₹{o.total}</td>
                <td className="px-4 py-3">
                  {new Date(o.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => setSelected(o)}
                    className="inline-flex items-center text-blue-600 hover:underline"
                  >
                    View <ChevronRight className="ml-1 h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Drawer - Order Details */}
      {selected && (
        <div className="fixed inset-0 z-50 flex">
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setSelected(null)}
          />
          {/* Drawer */}
          <div
            className="
              ml-auto h-full w-full 
              sm:max-w-md sm:rounded-l-2xl 
              bg-white p-6 shadow-xl 
              animate-slideIn
            "
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Order #{selected.id}</h3>
              <button onClick={() => setSelected(null)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <Users className="h-4 w-4" />
                {selected.user}
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Clock className="h-4 w-4" />
                {new Date(selected.createdAt).toLocaleString()}
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <IndianRupee className="h-4 w-4" />₹{selected.total}
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="h-4 w-4" /> {selected.address}
              </div>
            </div>

            <div className="mt-6">
              <div className="text-sm font-medium">Items</div>
              <ul className="mt-2 space-y-2">
                {selected.items.map((i) => (
                  <li
                    key={i.id}
                    className="flex justify-between text-sm text-gray-700"
                  >
                    <span>
                      {i.product} × {i.quantity}
                    </span>
                    <span>₹{i.price}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button className="mt-6 w-full rounded-xl bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700">
              Cancel Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
