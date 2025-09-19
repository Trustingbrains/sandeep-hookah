import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import {  useHookahProducts } from "./HookahGrid";

const hookahs = () => {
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
      breakpoint: 480, // Small Mobile
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 768, // Tablet & large phones
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 1024, // Small laptop & tablet landscape
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
      },
    },
  ],
};


  const HookahProducts = useHookahProducts();
   const { addToCart } = useCart(); // use context

  return (
    <div className="bg-pink-50  p-6 rounded-lg max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 mt-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
        {/* Left text section */}
    <div className="col-span-1 flex flex-col justify-center text-center md:text-left">
  {/* 👇 Ye mobile pe dikhega */}
  <div className="flex flex-row sm:flex-row sm:items-center justify-between md:hidden gap-2">
    <p className="font-bold tracking-widest text-purple-900 uppercase text-2xl">
      Hookah Lovers..
    </p>
    <Link to="/hookah">
      <button 
        className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-[#FF007F] 
                   shadow-[0_0_20px_#FF4DB8] animate-pulse transition h-[40px] w-[150px]"
      >
        More Items →
      </button>
    </Link>
  </div>


  {/* 👇 Ye tablet/desktop ke liye (h2 bhi dikhana hai) */}
  <div className="hidden md:flex md:flex-col md:text-left">
    <p className="text-sm font-bold tracking-widest text-black uppercase">
      Hookah Lovers..
    </p>
    <h2 className="text-3xl font-bold text-pink-700 leading-snug mt-2">
      Buy it once or Get on rent and enjoy the party.....
    </h2>
    <Link to="/hookah">
      <button
        className="mt-4 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-[#FF007F] 
                   shadow-[0_0_20px_#FF4DB8] animate-pulse transition"
      >
        More Items →
      </button>
    </Link>
  </div>
</div>


        {/* Slider section */}
        <div className="col-span-3">
          <Slider {...settings}>
            {HookahProducts.map((item) => (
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
      </div>
    </div>
  );
};

export default hookahs;
