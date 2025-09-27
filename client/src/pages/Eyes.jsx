import React, { useEffect, useState } from "react";

const Eyes = () => {
  const [rotate, setRotate] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      let mouseX = e.clientX;
      let mouseY = e.clientY;

      let deltaX = mouseX - window.innerWidth / 2;
      let deltaY = mouseY - window.innerHeight / 2;

      let angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
      setRotate(angle - 180);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="eye w-full h-screen overflow-hidden py-20 flex flex-col items-center">
      {/* Eyes Section */}
      <div
        data-scroll
        data-scroll-speed="-.4"
        className="relative w-full h-full bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center"
        style={{
          backgroundImage:
            "url('https://crochetinthesun.com/wp-content/uploads/2020/04/Feature-c2c-striped.png')",
        }}
      >
        <div className="flex sm:flex-row gap-10 sm:gap-20 items-center justify-center mt-12 sm:-mt-60">
          {/* Left Eye */}
          <div className="flex items-center justify-center w-[40vw] sm:w-[15vw] h-[40vw] sm:h-[15vw] rounded-full bg-[url('https://www.shutterstock.com/image-photo/white-crocheted-fabric-texture-600nw-551804332.jpg')]">
            <div className="relative w-2/3 h-2/3 rounded-full bg-[url('https://media.istockphoto.com/id/1437452994/photo/hand-made-crochet-pattern-textured-abstract-background.jpg?s=612x612&w=0&k=20&c=tEjXQHJI0DP3AYxu1RaJjaf-28CraACXQpYBUhKkHQE=')]">
              <div
                style={{ transform: `translate(-50%, -50%) rotate(${rotate}deg)` }}
                className="line absolute top-1/2 left-1/2 w-full h-10"
              >
                <div className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 rounded-full bg-[url('https://www.shutterstock.com/image-photo/white-crocheted-fabric-texture-600nw-551804332.jpg')]"></div>
              </div>
            </div>
          </div>

          {/* Right Eye */}
          <div className="flex items-center justify-center w-[40vw] sm:w-[15vw] h-[40vw] sm:h-[15vw] rounded-full bg-[url('https://www.shutterstock.com/image-photo/white-crocheted-fabric-texture-600nw-551804332.jpg')]">
            <div className="relative flex items-center justify-center w-2/3 h-2/3 rounded-full bg-[url('https://media.istockphoto.com/id/1437452994/photo/hand-made-crochet-pattern-textured-abstract-background.jpg?s=612x612&w=0&k=20&c=tEjXQHJI0DP3AYxu1RaJjaf-28CraACXQpYBUhKkHQE=')]">
              <div
                style={{ transform: `translate(-50%, -50%) rotate(${rotate}deg)` }}
                className="line absolute top-1/2 left-1/2 w-full h-10"
              >
                <div className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 rounded-full bg-[url('https://www.shutterstock.com/image-photo/white-crocheted-fabric-texture-600nw-551804332.jpg')]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* View Deals Section */}
        <div className="mt-12 sm:mt-20 px-4 sm:px-0 w-full sm:w-auto sm:absolute sm:bottom-12 sm:left-1/2 sm:-translate-x-1/2 text-center">
          <div className="bg-white/80 p-6 rounded-xl shadow-lg max-w-lg mx-auto">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900">
              ✨ Unbeatable Deals Await ✨
            </h2>
            <p className="mt-3 text-base sm:text-lg text-gray-700">
              Handpicked offers crafted just for you — grab them before they’re
              gone!
            </p>

            <button className="mt-4 px-6 py-2 bg-pink-500 text-white rounded-md hover:bg-pink-600 transition">
              View Deals
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Eyes;
