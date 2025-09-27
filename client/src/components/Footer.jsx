import React from "react";


const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-pink-500 via-pink-600 to-pink-700 text-white py-12 mt-16">
      <div className="container mx-auto px-6">
        {/* Top Grid */}
        <div className="grid md:grid-cols-5 gap-10 text-sm">
          {/* Logo & Newsletter */}
          <div className="col-span-2">
            <h1 className="text-3xl font-extrabold tracking-wide">
              <span className="text-white">SisStitch</span>
            </h1>
            <p className="mt-4 font-semibold text-lg text-white">
              Stay in touch & get 15% off!
            </p>
            <p className="mt-2 text-pink-100">
              Join our email list for updates, special offers and more.
            </p>
            <div className="flex mt-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 rounded-l-full text-gray-700 w-full focus:outline-none"
              />
              <button className="bg-white text-pink-600 px-6 py-3 rounded-r-full font-semibold hover:bg-pink-100 transition">
                Sign Up
              </button>
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h3 className="font-bold mb-4 uppercase text-white tracking-wide">
              How can we help?
            </h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-pink-200 transition">My Account</a></li>
              <li><a href="#" className="hover:text-pink-200 transition">Orders</a></li>
              <li><a href="#" className="hover:text-pink-200 transition">Shipping</a></li>
              <li><a href="#" className="hover:text-pink-200 transition">Returns</a></li>
              <li><a href="#" className="hover:text-pink-200 transition">Gift Cards</a></li>
              <li><a href="#" className="hover:text-pink-200 transition">Contact Us</a></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h3 className="font-bold mb-4 uppercase text-white tracking-wide">
              Resources
            </h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-pink-200 transition">About Us</a></li>
              <li><a href="#" className="hover:text-pink-200 transition">Pattern Errata</a></li>
              <li><a href="#" className="hover:text-pink-200 transition">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-pink-200 transition">Special Offers</a></li>
              <li><a href="#" className="hover:text-pink-200 transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-pink-200 transition">Tutorials</a></li>
            </ul>
          </div>

          {/* About Column */}
          <div>
            <h3 className="font-bold mb-4 uppercase text-white tracking-wide">
              Celebrating Creativity!
            </h3>
            <p className="text-pink-100 text-sm leading-relaxed">
              SisStitch is all about crochet tradition—with your twist!  
              No rules, just creativity. Thanks for making with us 💕
            </p>
            <h3 className="font-bold mt-5 mb-3 uppercase text-white">
              Follow us
            </h3>
            <div className="flex gap-4 text-lg">
              {/* <a href="#" className="hover:text-pink-200"><FaInstagram /></a>
              <a href="#" className="hover:text-pink-200"><FaFacebookF /></a>
              <a href="#" className="hover:text-pink-200"><FaPinterestP /></a>
              <a href="#" className="hover:text-pink-200"><FaXTwitter /></a>
              <a href="#" className="hover:text-pink-200"><FaYoutube /></a> */}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-pink-300 pt-6 text-center text-xs text-pink-100">
          © {new Date().getFullYear()} SisStitch. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
