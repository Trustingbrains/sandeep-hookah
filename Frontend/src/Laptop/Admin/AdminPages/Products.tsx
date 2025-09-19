import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

interface Product {
  id: number;
  product_name: string;
  price: number;
  category: string;
  stock: number;
}

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("all");
  const [categories, setCategories] = useState<string[]>([]);

  const navigate = useNavigate();

  const handleEdit = (product: Product) => {
    navigate("/admin/productlist", { state: { product } });
  };

  const handleDelete = async (product_id: string) => {
    try {
      await axios.delete(`http://localhost:8000/api/product/remove/${product_id}`);
      setProducts(products.filter((p) => String(p.id) !== product_id));
      alert("Deleted product successfully!");
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/product/get")
      .then((res) => {
        setProducts(res.data);
        const cats = Array.from(new Set(res.data.map((p: any) => p.category)));
        setCategories(cats);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    category === "all" ? products : products.filter((p) => p.category === category);

  if (loading) return <div>Loading products...</div>;

  return (
    <div className="space-y-4">
      {/* Top Controls */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border px-3 py-2 text-sm"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <Link to={"/admin/productlist"}>
          <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 w-full md:w-auto">
            + Add Product
          </button>
        </Link>
      </div>

{/* Products Table (with horizontal + vertical scroll) */} 
<div className="w-full overflow-x-auto rounded-2xl border bg-white shadow-sm">
  <div className="max-h-[400px] overflow-y-auto">
    <table className="min-w-[700px] w-full text-sm">
      <thead className="bg-gray-50 text-left text-gray-600 sticky top-0 z-10">
        <tr>
          <th className="px-4 py-3">ID</th>
          <th className="px-4 py-3">Name</th>
          <th className="px-4 py-3">Price</th>
          <th className="px-4 py-3">Category</th>
          <th className="px-4 py-3">Stock</th>
          <th className="px-4 py-3 text-right">Actions</th>
        </tr>
      </thead>
      <tbody>
        {filtered.map((p) => (
          <tr
            key={p.id}
            className="border-t hover:bg-gray-50 transition-colors"
          >
            <td className="px-4 py-3">{p.id}</td>
            <td className="px-4 py-3">{p.product_name}</td>
            <td className="px-4 py-3">₹{p.price}</td>
            <td className="px-4 py-3">{p.category}</td>
            <td className="px-4 py-3">{p.stock}</td>
            <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
              <button
                onClick={() => handleEdit(p)}
                className="rounded-md border px-3 py-1 text-xs text-blue-600 hover:bg-blue-100"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(String(p.id))}
                className="rounded-md border px-3 py-1 text-xs text-red-600 hover:bg-red-100"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>

    </div>
  );
};

export default Products;
