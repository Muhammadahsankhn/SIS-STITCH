import React from 'react';
import { useNavigate } from "react-router-dom"


const ProductCard = ({_id, image, title, price, discount, description }) => {

  const navigate = useNavigate();

  const handleShopNow = () => {
    navigate(`/product/detail/${_id}`, { state: { _id, image, title, price, discount, description } });
  };


  return (
    <div className="max-w-xs bg-white text-center p-4 shadow-2xs">
      {/* Product Image */}
      <img
        className="w-full h-100 object-cover"
        src={image}
        alt={title}
      />

      {/* Product Info */}
      <div className="mt-4">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <p className="text-gray-600 mt-1">{price}</p>

        {/* Button */}
        <button onClick={handleShopNow} className="mt-4 px-6 py-2 bg-pink-500 text-white rounded-2xl hover:bg-pink-600 transition">
          SHOP NOW
        </button>
      </div>
    </div>
  )
}

export default ProductCard
