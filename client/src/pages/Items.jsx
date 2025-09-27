import React from "react";
import Item from "../components/Item";



const Items = () => {
  const itemsData = [
    {
      id: 1,
      img: "https://d2q9kw5vp0we94.cloudfront.net/i/_/_cms/9cb5d60a4ee3b2c35e2f86c138dfa827_BestSellingNoType.jpg~q=85",
      title: "Best Selling",
      link: "/products/BestSelling",
    },
    {
      id: 2,
      img: "https://d2q9kw5vp0we94.cloudfront.net/i/_/_cms/9cb5d60a4ee3b2c35e2f86c138dfa827_BestSellingNoType.jpg~q=85",
      title: "New Arrivals",
      link: "/products/NewArrivals",
    },
    {
      id: 3,
      img: "https://d2q9kw5vp0we94.cloudfront.net/i/_/_cms/9cb5d60a4ee3b2c35e2f86c138dfa827_BestSellingNoType.jpg~q=85",
      title: "Trending",
      link: "/products/Treanding",
    },
    {
      id: 4,
      img: "https://d2q9kw5vp0we94.cloudfront.net/i/_/_cms/9cb5d60a4ee3b2c35e2f86c138dfa827_BestSellingNoType.jpg~q=85",
      title: "Limited Edition",
      link: "/products/LimitedEdition",
    }

  ];

  return (
    <div className="px-20 py-10 flex-col flex items-center">
      {/* Email Section */}
      <div className=" rounded-lg p-6 text-center mb-10 ">
        <h2 className="text-2xl font-semibold mb-4">Subscribe to Our Newsletter</h2>
        <p className="text-gray-600 mb-6">
          Get the latest updates on new arrivals, sales, and exclusive offers.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 w-full sm:w-80 rounded-md border border-gray-300 focus:ring-2 focus:ring-pink-400 outline-none"
          />
          <button className="px-6 py-2 bg-pink-500 text-white rounded-md hover:bg-pink-600 transition">
            Subscribe
          </button>
        </div>
      </div>

      {/* Items Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {itemsData.map((item) => (
          <Item key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
};

export default Items;
