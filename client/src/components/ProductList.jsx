import axios from "axios";
import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import Footer from "./Footer";
import Header from "./Header";

const ProductList = ({ category, heading }) => {
    const [product, setProduct] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:3000/users/product").then((res) => {
            let filterProduct;

            if (Array.isArray(category)) {
                filterProduct = res.data.filter((p) =>
                    category.map(c => c.toLowerCase()).includes(p.category.toLowerCase())
                )
            } else {
                filterProduct = res.data.filter(
                    (p) => p.category.toLowerCase() === category.toLowerCase()
                )
            }
            setProduct(filterProduct);
        });
    }, [category]);

    return (
        <div className="relative">
            <Header />
            <div className="w-full min-h-screen px-20 py-24 flex-col flex items-center ">

                {/* Section Heading */}
                <h2 className="text-3xl font-bold text-center mb-10">{heading}</h2>

                {/* Grid of Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {product.map((p) => (
                        <ProductCard
                            key={p._id}
                            _id={p._id}
                            image={`http://localhost:3000${p.image}`}
                            title={p.name}
                            discount={p.discount}
                            price={`$${p.price}`}
                            description={p.description}
                        />
                    ))}
                </div>

            </div>
            <Footer />
        </div>
    );
};

export default ProductList;
