import React, { useState } from "react";
import SearchIconn from "@mui/icons-material/Search";
import { useNavigate } from "react-router-dom";

const SearchOverlay = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (query.trim() !== "") {
      navigate(`/search?q=${query}`); // redirect to FilteredProduct page with query
      onClose(); // close overlay
    }
  };

  return (
    <>
      {/* Background Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          onClick={onClose}
        ></div>
      )}

      {/* Sliding Search Bar */}
      <div
        className={`fixed top-0 right-0 h-24 w-full bg-zinc-600/30 backdrop-blur-sm shadow-lg z-50 transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-center h-full ">
          <div className="flex items-center bg-white rounded-full shadow-md px-4 py-2 w-full max-w-lg border border-gray-300 ">
            <input
              type="text"
              placeholder="Search here!"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 px-2 py-1 text-gray-700 rounded-full outline-none"
            />
            <button
              onClick={handleSearch}
              className="text-gray-500 hover:text-pink-500 transition"
            >
              <SearchIconn />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchOverlay;
