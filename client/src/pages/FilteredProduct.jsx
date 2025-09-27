import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import Header from "../components/Header";
import Footer from "../components/Footer";


const FilteredProduct = () => {
    const location = useLocation();
    const query = new URLSearchParams(location.search).get("q"); // get ?q=value
    const [products, setProducts] = useState([]);
    const [filtered, setFiltered] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:3000/users/product").then((res) => {
            setProducts(res.data);
        });
    }, []);

    useEffect(() => {
        if (query && products.length > 0) {
            const q = query.toLowerCase();
            setFiltered(
                products.filter(
                    (p) =>
                        p.name.toLowerCase().includes(q) ||
                        p.category?.toLowerCase().includes(q) ||
                        p.description?.toLowerCase().includes(q)
                )
            );
        }
    }, [query, products]);

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 px-10 py-20">
                <h2 className="text-2xl font-bold mb-6">
                    Search Results for: <span className="text-pink-500">{query}</span>
                </h2>

                {filtered.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {filtered.map((p) => (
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
                ) : (
                    <p className="text-gray-500">No results found.</p>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default FilteredProduct;
