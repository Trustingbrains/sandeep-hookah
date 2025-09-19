import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import {  useAccessoriesProducts } from "./AccessoriesGrid";


const Accessories = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    swipeToSlide: true,
    responsive: [
      {
        breakpoint: 1024, // Laptop
        settings: { slidesToShow: 3 }
      },
      {
        breakpoint: 768, // Tablet
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 480, // Mobile
        settings: { slidesToShow: 1 }
      }
    ]
  };
   
    const AccessoriesProducts = useAccessoriesProducts();
     const { addToCart } = useCart(); // use context

  return (
    <div className="bg-pink-50 p-6 rounded-lg max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 mt-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">

        {/* Slider section */}
        <div className="col-span-3">
          <Slider {...settings}>
            {AccessoriesProducts.map((item) => (
              <div key={item.id} className="p-2">
                <div className="bg-white rounded-lg shadow-md p-3 flex flex-col items-center">
                  {/* Image with Link to Product Detail */}
                   <Link to={`/product/${item.id}`}>
                  <img src={item.image} alt={item.product_name} className="rounded-lg w-full h-40 object-cover" />
                  </Link>
                  <div className="mt-2 text-center text-black">
                    <p className="text-lg font-bold text-black">₹{item.price}{" "}
                      <span className="line-through text-gray-500 text-sm">₹{item.discount}</span>
                    </p>
                    <p className="text-sm text-gray-600">{item.size}</p>
                    <p className="font-semibold text-gray-800 line-clamp-1 group-hover:line-clamp-none transition-all duration-200">{item.product_name}</p>
                    <p className="text-green-600 text-sm">⭐ {item.rating}</p>
                      <button onClick={() => addToCart(item.id)} className="mt-4 font-bold px-6 py-2 rounded-lg shadow-lg transition
                      bg-gradient-to-r from-yellow-500 to-yellow-300 text-black
                    hover:opacity-90 active:bg-transparent active:border active:border-yellow-300 active:text-yellow-600">
                        ADD
                  </button>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
          {/* Left text section */}
        <div className="col-span-1 flex flex-col justify-center text-center md:text-left">
         
          <p className="font-bold tracking-widest  text-[black] uppercase">Hooka Accessories..</p>
          <h2 className="text-3xl font-bold leading-snug mt-2 text-pink-700">
            Buy best quantity of all products...
          </h2>
          <Link to='/accessories'><button className="mt-4 px-4 py-2 bg-pink-500 text-white rounded-lg  hover:bg-[#FF007F] 
            shadow-[0_0_20px_#FF4DB8] 
            animate-pulse transition">
            More Items →
          </button></Link>
        </div>
      </div>
    </div>
  );
};

export default Accessories;
