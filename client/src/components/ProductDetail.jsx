import React, { useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import { useCart } from "./useCart";

const parseNumber = (value) => {
  if (value == null) return 0;
  if (typeof value === "number") return value;
  const s = String(value);
  const cleaned = s.replace(/[^0-9.]+/g, "");
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
};

const parsePercent = (value) => {
  if (value == null) return 0;
  if (typeof value === "number") return Math.round(value);
  const s = String(value);
  const cleaned = s.replace(/[^0-9]+/g, "");
  const n = parseInt(cleaned, 10);
  return Number.isFinite(n) ? n : 0;
};

const ProductDetail = () => {
  const { addToCart } = useCart();
  const { id } = useParams();
  const { state } = useLocation();

  const [style, setStyle] = useState({
    transformOrigin: "center center",
    transform: "scale(1)",
  });

  if (!state) return <p className="p-6">No product found for ID: {id}</p>;

  const { image, title, price, discount, description } = state;

  const originalPrice = parseNumber(price);
  const discountPercent = parsePercent(discount);
  const finalPrice = discountPercent
    ? (originalPrice * (1 - discountPercent / 100)).toFixed(2)
    : originalPrice.toFixed(2);

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    setStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: "scale(4)",
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transformOrigin: "center center",
      transform: "scale(1)", // reset zoom
    });
  };

  const handleAddToCart = () => {
     addToCart({ id, image, title, price, discount, description });
  }

  return (
    <div className="relative">
      <Header />
      <div className="max-w-5xl mx-auto pt-28 px-20 flex flex-col md:flex-row gap-10 relative">

        <div
          className="md:w-1/2 overflow-hidden rounded-lg shadow"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <img
            src={image}
            alt={title}
            className="w-full h-[500px] object-cover transition-transform duration-200 ease-out"
            style={style}
          />
        </div>

        {/* Right - Product Details */}
        <div className="md:w-1/2 flex flex-col justify-center text-left">
          <h2 className="text-3xl font-bold mb-4 flex gap-4">{title} <p className="font-medium text-pink-500">by Sisstitch</p></h2>

          {/* Price Section */}
          <div className="flex items-center gap-3">
            {discountPercent > 0 && (
              <p className="text-red-500 line-through text-lg">
                PKR {originalPrice.toFixed(2)}
              </p>
            )}
            <p className="text-2xl font-semibold text-zinc-600">
              PKR {finalPrice}
            </p>
            {discountPercent > 0 && (
              <span className="bg-red-500 text-white px-2 py-1 text-sm rounded">
                {discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-700 mt-4">
            {description || "No description available."}
          </p>

          {/* Action Button */}
          <button
           onClick={handleAddToCart}
           className="mt-6 px-6 py-3 bg-pink-500 text-white rounded-2xl hover:bg-pink-600 transition w-fit cursor-pointer">
            Add to Cart
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetail;
