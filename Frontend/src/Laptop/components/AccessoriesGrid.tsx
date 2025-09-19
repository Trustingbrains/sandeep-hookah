import React from "react";
import Product from "./ProductCategary";
import { useCart } from "../context/CartContext";
import  { useProducts } from "../context/products";
import { Link } from "react-router-dom";


  export function useAccessoriesProducts() {
    const products = useProducts();
    return products.filter(
      (product) => product.category?.toLowerCase() === "accessories"
    );
  }

export default function AccessoriesGrid() {
  const { addToCart } = useCart(); 
   const AccessoriesProducts = useAccessoriesProducts();

  return (
    <>
      {/* Product केवल medium और ऊपर पर दिखे */}
      <div className="hidden lg:block">
        <Product />
        <hr className="text-[black] mb-10" />
      </div> 

      <h1 className="text-[#800080] font-bold text-center">Accessories item</h1>

      {/* Grid setup */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 p-4 place-items-center">
        {AccessoriesProducts.map((item) => (
          <div
            key={item.id}
            className="group bg-white rounded-lg shadow-md p-3 flex flex-col 
                       items-center w-full max-w-[180px] sm:max-w-[200px] md:max-w-[200px] lg:max-w-[230px] 
                       h-[280px] sm:h-[300px] md:h-[320px] lg:h-[320px]"
          >
            {/* Image with Link to Product Detail */}
            <Link to={`/product/${item.id}`}>
            {/* Image */}
            <img
              src={item.image}
              alt={item.product_name}
              className="rounded-lg w-full h-28 sm:h-32 object-cover"
            />
            </Link>

            {/* Content */}
            <div className="mt-2 text-center text-black flex flex-col justify-between flex-grow w-full">
              <div>
                <p className="text-lg font-bold text-black truncate">
                  ₹{item.price}{" "}
                  <span className="line-through text-gray-500 text-sm">
                    ₹{item.discount}
                  </span>
                </p>
                <p className="text-sm text-gray-600 truncate">{item.size}</p>

                {/* Product name limited to 1 line with dots */}
               <p className="font-semibold text-gray-800 line-clamp-1  transition-all duration-200">
                  {item.product_name}
                </p>

                <p className="text-green-600 text-sm">
                  ⭐ {item.rating}
                </p>
              </div>

              {/* Button inside card bottom */}
              <div className="mt-3">
                <button
                  onClick={() => addToCart(item.id)}
                  className="w-auto font-bold px-3 py-1.5 text-sm rounded-md shadow-sm 
                             border border-purple-600 text-purple-600 
                             hover:bg-purple-50 active:bg-purple-500 transition"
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
