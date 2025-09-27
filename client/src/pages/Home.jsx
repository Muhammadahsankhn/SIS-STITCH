import React, { useState, useEffect } from "react";
import Header from "../components/Header"; // Import the new Header

const Home = () => {
  // Hero slides
  const slides = [
    {
      url: "https://secretyarnery.com/cdn/shop/articles/crochet-modern-revival-photo-realistic-8k_6306a0f8-e02a-4909-9eeb-3176fe64f200.jpg?v=1741589682",
      title: "Welcome to SIS Stitch",
      subtitle: "Handmade crochet creations with love 💖",
      link: "/collection",
    },
    {
      url: "https://media.gettyimages.com/id/1090315868/video/close-up-on-womans-hands-knitting.jpg?s=640x640&k=20&c=rSOH0BhHRCqFPLh7j2VY34ug_wX0q2uIpDGwOOS6THc=",
      title: "Discover Premium Yarn",
      subtitle: "Soft, colorful, and perfect for your next project 🧵",
      link: "/yarn",
    },
    {
      url: "https://i.etsystatic.com/13118724/r/il/bf0c3e/2249479930/il_fullxfull.2249479930_rlut.jpg",
      title: "Exclusive Crochet Patterns",
      subtitle: "Create something beautiful today ✨",
      link: "/patterns",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto swap every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="h-screen relative">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <div className="relative w-full h-screen overflow-hidden">
        <img
          src={slides[currentIndex].url}
          alt="hero"
          className="w-full h-full object-cover transition-all duration-1000 ease-in-out"
        />

        {/* Text Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-black/40 px-4">
          <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg text-center">
            {slides[currentIndex].title}
          </h1>
          <p className="mt-4 text-lg md:text-2xl drop-shadow-md text-center">
            {slides[currentIndex].subtitle}
          </p>

        
        </div>

        {/* Dots indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-3 w-3 rounded-full transition ${currentIndex === index ? "bg-black" : "bg-white"
                }`}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
