import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import axios from "axios";

const PopularPatterns = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/users/product").then((res) => {
      setProducts(res.data);
    });
  }, []);

  return (
    <div className="w-full min-h-auto px-20 py-12 flex-col flex items-center">
      {/* Section Heading */}
      <h2 className="text-3xl font-bold text-center mb-10">
        Shop our Popular Patterns!
      </h2>

      {/* Grid of Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {products.slice(0,4).map((p) => (
          <ProductCard
            key={p._id}
            _id={p._id}
            image={`http://localhost:3000${p.image}`}
            title={p.name}
            discount={p.discount}
            price={`PKR${p.price}`}
            description={p.description}
          />
        ))}
      </div>

    </div>
  );
};

export default PopularPatterns;
