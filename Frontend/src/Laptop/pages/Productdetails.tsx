import React from "react";
import { useParams } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useProducts } from "../context/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();

  // ✅ hook ab component ke andar
  const products = useProducts();  
   const { addToCart } = useCart(); // use context

  // ✅ fix: yahan 'p.id' string nahi, variable hona chahiye
  const product = products.find((p) => String(p.id) === id);

  if (!product) {
    return <p className="text-center text-red-600 mt-10">Product not found</p>;
  }

  const settings = {
    dots: true,
    infinite: true,
    speed: 400,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <div className="w-full max-w-md sm:max-w-2xl lg:max-w-4xl mx-auto p-4 overflow-hidden">
      {/* Image Slider */}
      <Slider {...settings}>
        
          <div className="flex justify-center">
            <img
              src={product.image}
              alt={product.product_name}
              className="w-full h-320 object-contain rounded-lg"
            />
          </div>
        
      </Slider>

      {/* Product Title */}
      <h1 className="text-xl sm:text-2xl font-bold mt-4 text-gray-800">
        {product.product_name}
      </h1>

      {/* Price & Unit */}
      <div className="flex items-center justify-between mt-2">
        <p className="text-lg sm:text-xl font-semibold text-purple-700">
          ₹{product.price}
        </p>
        <p className="text-sm text-gray-900">{product.discount}</p>
      </div>

      {/* Add to Cart Button */}
      <button onClick={() => addToCart(product.id)} className="w-[200px] mt-4 py-2 font-semibold rounded-md border border-purple-600 text-purple-600 hover:bg-purple-50 transition">
        Add to Cart
      </button>

      {/* Product Details */}
      <div className="mt-6 space-y-3 text-sm text-gray-700">
        <p>
          <span className="font-semibold">Description: </span>
          {product.description}
        </p>
        <p>
          <span className="font-semibold">Return Policy: </span>
          {product.description}
        </p>
      </div>
    </div>
  );
}
