import React from "react";
import { Link } from "react-router-dom";
import img3 from "../../assets/hookahall.svg";
import img4 from "../../assets/fleverall.svg";
import img6 from "../../assets/accesseriesall.svg";
import img7 from "../../assets/coleall.svg";

const categories = [
  { name: "Hookah", img: img3, link: "/hookah" },
  { name: "Flavors", img: img4, link: "/flever" },
  { name: "Accessories", img: img6, link: "/accessories" },
  { name: "Charcoal", img: img7, link: "/charcoal" },
];

export default function Product() {
  return (
<div className="w-full text-black my-5 max-w-7xl mx-auto px-3">
  <div
    className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-4 gap-3 sm:gap-6 justify-items-center"
  >
    {categories.map((cat, index) => (
      <Link
        to={cat.link}
        key={index}
        className="flex flex-col items-center w-full max-w-[90px] sm:max-w-[120px] md:max-w-[150px]"
      >
        <div className="flex flex-col items-center justify-between bg-white border rounded-xl shadow-md hover:shadow-lg transition w-full h-full p-1">
          {/* Image */}
          <img
            src={cat.img}
            alt={cat.name}
            className="w-[50px] h-[50px] sm:w-[90px] sm:h-[70px] md:w-[100px] md:h-[100px] 
                      object-contain"
          />

          {/* Name at bottom */}
          <p
            className="text-xs sm:text-sm md:text-base text-center font-medium mt-2 truncate w-full"
            title={cat.name} // hover par full name dikhega
          >
            {cat.name}
          </p>
        </div>
      </Link>
    ))}

  </div>
</div>

  );
}
