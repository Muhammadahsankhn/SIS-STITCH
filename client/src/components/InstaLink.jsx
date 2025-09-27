import React from "react";

const InstaLink = ({ image, link }) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="block overflow-hidden rounded-lg shadow-md hover:shadow-xl transition"
    >
      <img
        src={image}
        alt="Instagram Product"
        className="w-64 h-64 object-cover rounded-lg"
      />
    </a>
  );
};

export default InstaLink;
