import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useFlavorsProducts } from "./FleverGrid";


const Flavors = () => {

  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 5,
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

  const FlavorsProducts = useFlavorsProducts();


   const { addToCart } = useCart(); // use context

  return (
    <div className="bg-[#E3CFFF] p-6 rounded-lg max-w-7xl mt-10 mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">

        {/* Slider section */}
        <div className="col-span-4">
        <div className="about flex items-center justify-between mb-2">
          <h1 className="font-bold tracking-widest text-purple-900 uppercase text-2xl">
            Hookah Flavors..
          </h1>


          <Link to={"/flever"}>
            <button className="relative mt-4 px-6 py-2 rounded-lg text-white font-semibold bg-[#9B00EF] hover:bg-[#6A00A5] shadow-[0_0_20px_#9B00EF] animate-pulse">
            More Items →
            </button>
          </Link>
        </div>

          <Slider {...settings}>
            {FlavorsProducts.map((item) => (
              <div key={item.id} className="p-2">
                <div className="bg-white rounded-lg shadow-md p-3 flex flex-col items-center">
                  {/* Image with Link to Product Detail */}
                   <Link to={`/product/${item.id}`}>
                  <img src={item.image} alt={item.product_name} className="rounded-lg w-full h-40 object-cover" />
                  </Link>
                  <div className="mt-2 text-center">
                    <p className="text-lg font-bold text-black">₹{item.price}{" "}
                      <span className="line-through text-gray-500 text-sm">₹{item.discount}</span>
                    </p>
                    <p className="text-sm text-gray-600">{item.size}</p>
                    <p className="font-semibold text-gray-800 line-clamp-1 group-hover:line-clamp-none transition-all duration-200">{item.product_name}</p>
                    <p className="text-green-600 text-sm">⭐ {item.rating} </p>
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

export default Flavors;
