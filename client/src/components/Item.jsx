import React from "react";
import EastIcon from "@mui/icons-material/East";
import { Link } from "react-router-dom";

const Item = ({ img, title, link }) => {
  return (
    <div className="relative group overflow-hidden rounded-lg shadow-lg">
      {/* Image */}
      <Link to={link}>
        <img
          src={img}
          alt={title}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </Link>

      {/* Text Overlay */}
      <div className="absolute inset-0 bg-black/40 opacity-100 group-hover:opacity-0 transition duration-500 flex flex-col items-center justify-center text-white">
        <h2 className="text-xl font-bold mb-2">{title}</h2>
        <Link to={link} className="uppercase underline flex items-center gap-1">
          Shop Now <EastIcon fontSize="small" />
        </Link>
      </div>
    </div>
  );
};

export default Item;
