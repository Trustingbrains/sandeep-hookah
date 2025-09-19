import React from "react";
import Product from "./ProductCategary";
import { useCart } from "../context/CartContext";
import { useProducts } from "../context/products";
import { Link } from "react-router-dom";

// 👇 Ye export kar diya
export function useFlavorsProducts() {
  const products = useProducts();
  return products.filter(
    (product) => product.category?.toLowerCase() === "flavour"
  );
}


export default function FleverGrid() {
  const { addToCart } = useCart();
  const FlavorsProducts = useFlavorsProducts(); // hook ka use
  return (
    <>
      <div className="hidden lg:block">
        <Product />
        <hr className="text-[black] mb-10" />
      </div>

      <h1 className="text-[#800080] font-bold text-center">Flavors item</h1>

      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 p-4 place-items-center">
        {FlavorsProducts.map((item) => (
          <div key={item.id} className="group bg-white rounded-lg shadow-md p-3 flex flex-col items-center w-full max-w-[200px] h-[300px]">
            {/* Image with Link to Product Detail */}
            <Link to={`/product/${item.id}`}>
            <img
              src={item.image || "/placeholder.jpg"}
              alt={item.product_name}
              className="rounded-lg w-full h-28 sm:h-32 object-cover"
            />
            </Link>

            <div className="mt-2 text-center text-black flex flex-col justify-between flex-grow w-full">
              <p className="text-lg font-bold text-black truncate">
                ₹{item.price}
              </p>
              <p className="text-sm text-gray-600 truncate">{item.size}</p>
              <p className="font-semibold text-gray-800 line-clamp-1">
                {item.product_name}
              </p>
              <p className="text-green-600 text-sm">⭐ {item.rating}</p>

              <div className="mt-3">
                <button
                  onClick={() => addToCart(item.id)}
                  className="w-auto font-bold px-3 py-1.5 text-sm rounded-md shadow-sm border border-purple-600 text-purple-600 hover:bg-purple-50 active:bg-purple-500 transition"
                >
                  ADD
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
