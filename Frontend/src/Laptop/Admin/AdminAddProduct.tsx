import axios from "axios";
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

interface ProductFormProps {
  product?: any; // edit ke liye
  onSuccess?: () => void; // update/add hone ke baad callback
}

const AdminAddProduct: React.FC<ProductFormProps> = ({ onSuccess }) => {
  const location = useLocation();
  const product = location.state?.product;
  const [formData, setFormData] = useState<any>({
    product_name: "",
    price: "",
    size: "",
    description: "",
    discount: "",
    rating: "",
    category: "",
    image: null,
  });

  // Agar edit mode hai to existing product ke data fill ho jaye
  useEffect(() => {
    if (product) {
      setFormData({
        product_name: product.product_name || "",
        price: product.price || "",
        size: product.size || "",
        description: product.description || "",
        discount: product.discount || "",
        rating: product.rating || "",
        category: product.category || "",
        image: null, // image dobara select karni hogi
      });
    }
  }, [product]);

  // input change handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // file input handle
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      image: e.target.files ? e.target.files[0] : null,
    });
  };

  // form submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null) {
          data.append(key, formData[key]);
        }
      });

      let result;
      if (product?.id) {
        // Edit mode
        result = await axios.put(`http://localhost:8000/api/product/update/${product.id}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("Product updated successfully!");
      } else {
        // Add mode
        result = await axios.post("http://localhost:8000/api/product/add", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("Product added successfully!");
      }

      console.log(result.data);
      if (onSuccess) onSuccess();
    } catch (err) {
      console.log("Error while saving product:", err);
      alert("Failed to save product!");
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">
        {product ? "Edit Product" : "Add New Product"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Product Name */}
        <div>
          <label className="block font-medium mb-1">Product Name</label>
          <input
            type="text"
            name="product_name"
            placeholder="Enter product name"
            value={formData.product_name}
            onChange={handleChange}
            className="w-full border p-2 rounded-md border-gray-900"
            required
          />
        </div>

        {/* Price */}
        <div>
          <label className="block font-medium mb-1">Price</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Enter product price"
            className="w-full border p-2 rounded-md border-gray-900"
            required
          />
        </div>

        {/* Size */}
        <div>
          <label className="block font-medium mb-1">Size</label>
          <input
            type="text"
            name="size"
            value={formData.size}
            onChange={handleChange}
            placeholder="Enter size (optional)"
            className="w-full border p-2 rounded-md border-gray-900"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block font-medium mb-1">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter product description"
            className="w-full border p-2 rounded-md border-gray-900"
            rows={3}
          />
        </div>

        {/* Discount */}
        <div>
          <label className="block font-medium mb-1">Discount (%)</label>
          <input
            type="number"
            name="discount"
            value={formData.discount}
            onChange={handleChange}
            placeholder="Enter discount"
            className="w-full border p-2 rounded-md border-gray-900"
          />
        </div>

        {/* Rating */}
        <div>
          <label className="block font-medium mb-1">Rating</label>
          <input
            type="text"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            placeholder="Product rating"
            className="w-full border p-2 rounded-md border-gray-900"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block font-medium mb-1">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border p-2 rounded-md border-gray-900"
          >
            <option value="">-- Select Category --</option>
            <option value="Hookah">Hookah</option>
            <option value="Charcoal">Charcoal</option>
            <option value="Flavour">Flavour</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>

        {/* Image */}
        <div>
          <label className="block font-medium mb-1">Product Image</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full border p-2 rounded-md border-gray-900"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          {product ? "Update Product" : "Save Product"}
        </button>
      </form>
    </div>
  );
};

export default AdminAddProduct;
