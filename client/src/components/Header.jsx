import { useCart } from "./useCart";
import React, { useState, useEffect } from "react";
import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import CartDrawer from "../components/CartDrawer";
import SearchIconn from "../components/SearchIcon";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";


const Header = () => {
  
  const { cartItems } = useCart();

  const [menuicon, setmenuicon] = useState(false);
  const navigate = useNavigate();
  const links = ["Shop", "Categories", "Collections", "Deals"];

  const submenus = {
    Shop: [
      { label: "All Products", path: "/products" },
      { label: "Best Selling", path: "/products/BestSelling" },
      { label: "Trending", path: "/products/Treanding" },
      { label: "New Arrivals", path: "/products/NewArrivals" },
      { label: "Limited Edition", path: "/products/LimitedEdition" },
    ],
    Categories: [
      { label: "Yarn", path: "/categories/yarn" },
      { label: "Hooks", path: "/categories/hooks" },
      { label: "Kits", path: "/categories/kits" },
      { label: "Accessories", path: "/categories/accessories" },
    ],
    Collections: [
      { label: "Skill Level", path: "/collections/skill-level" },
      { label: "Project Type", path: "/collections/project-type" },
      { label: "Technique", path: "/collections/technique" },
    ],
    Deals: [
      { label: "Clearance", path: "/deals/clearance" },
      { label: "Bundle Offers", path: "/deals/bundles" },
      { label: "Flash Sale", path: "/deals/flash" },
    ],
  };

  const [openMenu, setOpenMenu] = useState(null);
  const [isSearch, setIsSearch] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // 👤 Profile Dropdown
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [user, setUser] = useState(null);



  // Load user from localStorage (or API)
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user")); // from login
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const handleMenuClick = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };



  const handleProfileClick = () => {
    if (user) {
      setIsProfileOpen((prev) => !prev); // toggle dropdown
    } else {
      navigate("/users/authentication");
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem("user"); // clear user
    setUser(null);
    setIsProfileOpen(false);
    navigate("/users/authentication");
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);



  
  return (
    <>
      {/* Header */}
      <div
        className={`fixed top-0 left-0 w-full h-20 flex items-center justify-between px-6 sm:px-20 transition-all duration-300  
        ${isScrolled
            ? "bg-white/90 text-black z-50 shadow-xl"
            : " bg-transparent text-black hover:text-black hover:bg-white/90"
          }`}
      >
        {/* Logo */}
        <a href="/">
          <img
            src="/image.png"
            alt="logo"
            className="h-16 w-auto object-contain rounded-full cursor-pointer"
          />
        </a>

        {/* Desktop Links */}
        <div className="hidden sm:flex space-x-8 text-lg font-medium relative">
          {links.map((link, index) => (
            <div key={index} className="relative">
              <p
                onClick={() => handleMenuClick(link)}
                className="cursor-pointer text-xl uppercase font-normal transition-colors duration-300"
              >
                {link}
              </p>

              {openMenu === link && submenus[link] && (
                <div className="absolute top-auto bg-white shadow-xl rounded-xl px-6 py-4 text-black space-y-3">
                  {submenus[link].map((item, idx) => (
                    <Link
                      key={idx}
                      to={item.path}
                      onClick={() => {
                        setmenuicon(false)
                        setOpenMenu(false)
                      }}
                      className="block p-[0.5] cursor-pointer hover:text-pink-500 transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Icons + Menu Toggle */}
        <div className="flex items-center gap-5 text-3xl relative transition-colors duration-300">
          {/* Search */}
          <button
            onClick={() => setIsSearch(true)}
            className="cursor-pointer block"
          >
            <SearchIcon />
          </button>

          {/* Profile */}
          <div className="relative">
            <button className="cursor-pointer" onClick={handleProfileClick}>
              {user ? (
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-500 text-white text-lg font-bold">
                  {user.fullname.charAt(0).toUpperCase()}
                </div>
              ) : (
                <PersonIcon />
              )}
            </button>

            {isProfileOpen && user && (
              <div className="absolute right-0 mt-2 w-56 bg-white shadow-lg rounded-xl py-4 px-5 text-black">
                <p className="font-semibold text-xl">{user.fullname}</p>
                <p className="text-sm text-gray-500">{user.email}</p>
                <button
                  onClick={handleSignOut}
                  className="mt-3 w-full bg-red-500 text-white py-1 text-xl font-bold rounded-lg hover:bg-red-600 transition"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>

          {/* Cart */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center cursor-pointer"
          >
            
            <span className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center rounded-full bg-black text-white text-xs">
              {cartItems ? cartItems.length : 0}
            </span>
            <ShoppingCartIcon />
          </button>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setmenuicon(!menuicon)}
            className="sm:hidden block text-3xl cursor-pointer"
          >
            {menuicon ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div >

      {/* Mobile Menu */}
      {
        menuicon && (
          <div className="fixed top-20 left-0 w-full bg-white shadow-lg sm:hidden z-40">
            <div className="flex flex-col space-y-4 p-6 text-lg font-medium">
              {links.map((link, index) => (
                <div key={index}>
                  <p
                    onClick={() => handleMenuClick(link)}
                    className="cursor-pointer text-xl uppercase font-normal transition-colors duration-300"
                  >
                    {link}
                  </p>
                  {openMenu === link && submenus[link] && (
                    <div className="ml-4 mt-2 space-y-2">
                      {submenus[link].map((item, idx) => (
                        <Link
                          key={idx}
                          to={item.path}
                          onClick={() => {
                            setmenuicon(false)
                            setOpenMenu(false)
                          }}
                          className="block p-[0.5] cursor-pointer hover:text-pink-500 transition-colors duration-200"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )
      }

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Search Drawer */}
      <SearchIconn isOpen={isSearch} onClose={() => setIsSearch(false)} />
    </>
  );
};

export default Header;
