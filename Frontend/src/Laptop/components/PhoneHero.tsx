import React from 'react';
import { Clock, Truck, Shield, Star } from 'lucide-react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import img3 from '../../assets/HookahNight.png';
import img4 from '../../assets/HookahRent.png';
import img5 from '../../assets/HookahFlaver.png';
import banner from '../../assets/Bannerr.png';
import Product from './ProductCategary';

const PhoneHero: React.FC = () => {
  const features = [
    { icon: Clock, text: '30 min delivery', color: 'text-green-400' },
    { icon: Shield, text: 'Premium Quality', color: 'text-blue-400' },
    { icon: Truck, text: 'Free Delivery', color: 'text-yellow-400' },
    { icon: Star, text: '4.8 Rating', color: 'text-purple-400' },
  ];

  const cards = [img5, img3, img4];

  // 🔹 Slick Slider Settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: false,
  };

  return (
    <section className="relative max-w-7xl mx-auto lg:py-10 md:py-8 px-4 sm:px-6  lg:px-">
      {/* 🔹 Hero Banner */}
      <div className="hero-img">
        <img src={banner} alt="Hookah Banner" className="w-full rounded-xl" />
      </div>

      <Product />

      {/* 🔹 Cards Section */}
      <div className="mt-6">
        {/* ✅ Mobile: Slick Slider */}
        <div className="sm:hidden ">
          <Slider {...settings}>
            {cards.map((img, idx) => (
              <div key={idx} className="flex justify-center">
                <img
                  src={img}
                  className="h-[180px] w-full object-cover rounded-xl border-2 border-white shadow-md mx-auto"
                />
              </div>
            ))}
          </Slider>
        </div>

        {/* ✅ Tablet & Desktop: Grid */}
        <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 gap-3">
          {cards.map((img, idx) => (
            <img
              key={idx}
              src={img}
              className=" w-full object-cover rounded-xl border-2 border-white shadow-md"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhoneHero;
