import React, { useState, useEffect } from 'react';

const banners = [
  {
    id: 1,
    image: 'https://www.nop-station.com/images/uploaded/Marketplace/bKash-Payment.webp', // Replace with your actual banner URLs
  },
  {
    id: 2,
    image: 'https://www.logo.wine/a/logo/BKash/BKash-bKash-Logo.wine.svg',
  },
  {
    id: 3,
    image: 'https://i0.wp.com/banglatech24.com/wp-content/uploads/2023/01/utility-offer.jpg?resize=700%2C259&ssl=1',
  },
];

const BannerSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="px-4 mt-2">
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={banners[current].image}
          alt={`Banner ${current + 1}`}
          className="w-full object-cover rounded-xl shadow"
        />
        {/* Dots */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
          {banners.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${
                i === current ? 'bg-white' : 'bg-gray-300'
              }`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BannerSlider;
