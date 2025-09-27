import React, { useEffect, useState } from "react";
import InstaLink from "../components/InstaLink";
import axios from "axios";

const VisitUs = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/users/product").then((res) => {
      // Filter only products with category = insta
      const instaProducts = res.data.filter(
        (p) => p.category?.toLowerCase() === "insta"
      );
      setProducts(instaProducts);
    });
  }, []);

  return (
    <>
      {/* Instagram Section */}
      <div className="flex flex-col justify-center items-center bg-zinc-200 px-8 py-12">
        {/* Heading */}
        <h2 className="text-3xl font-bold mb-10">Follow Us on Instagram ✨</h2>

        {/* Instagram Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-8">
          {products.slice(0, 4).map((p) => (
            <InstaLink
              key={p._id}
              image={`http://localhost:3000${p.image}`}
              link={p.description} // description contains Instagram link
            />
          ))}
        </div>

        {/* View More Button */}
        {products.length > 4 && (
          <a
            href="https://www.instagram.com/sisstitch_28" 
            target="_blank"
            rel="noopener noreferrer"
            className="bg-pink-500 hover:bg-pink-600 text-white font-medium px-6 py-3 rounded-full transition"
          >
            View More on Instagram
          </a>
        )}
      </div>

      {/* About Us Section */}
      <div className="bg-pink-400 text-white shadow-lg rounded-none p-8 w-full text-center ">
        <h3 className="text-2xl font-semibold mb-4">About Us</h3>
        <p className="leading-relaxed max-w-3xl mx-auto">
          We are passionate about bringing you the latest designs and patterns.  
          Every product is carefully curated to bring inspiration and style into your life.  
          Connect with us on Instagram to stay updated with our newest collections! 🌸
        </p>
      </div>
    </>
  );
};

export default VisitUs;
