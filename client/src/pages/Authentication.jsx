import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Footer from "../components/Footer";
import Header from "../components/Header";

axios.defaults.withCredentials = true; // 🔹 allow cookies from backend

const Authentication = ({ mode }) => {
  const [isLogin, setIsLogin] = useState(mode === "login");
  const [formData, setFormData] = useState({ fullname: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = isLogin
        ? "http://localhost:3000/users/login"
        : "http://localhost:3000/users/register";

      const response = await axios.post(url, formData, { withCredentials: true });

      console.log("Auth Success:", response.data);

      // Save user to localStorage
      localStorage.setItem("user", JSON.stringify(response.data.user));

      if (response.data.role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/");
      }

    } catch (err) {
      console.error("Auth Error:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 relative">
      <Header />
      <div className="flex flex-grow items-center justify-center relative z-10 pt-24">
        <div className="bg-white/90 p-8 rounded-3xl shadow-2xl w-full max-w-md border-2 border-pink-200">
          {/* Toggle buttons */}
          <div className="flex justify-between mb-6 bg-pink-100 rounded-full p-1">
            <button
              onClick={() => setIsLogin(true)}
              className={`w-1/2 py-2 rounded-full font-semibold ${isLogin ? "bg-pink-400 text-white" : "text-pink-600 hover:bg-pink-200"
                }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`w-1/2 py-2 rounded-full font-semibold ${!isLogin ? "bg-pink-400 text-white" : "text-pink-600 hover:bg-pink-200"
                }`}
            >
              Register
            </button>
          </div>

          {/* Forms */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            {!isLogin && (
              <input
                type="text"
                name="fullname"
                placeholder="Full Name"
                value={formData.fullname}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-pink-300"
                required
              />
            )}
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-pink-300"
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-pink-300"
              required
            />

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              className="w-full py-2 bg-pink-400 text-white rounded-xl font-semibold hover:bg-pink-500"
            >
              {isLogin ? "Sign In" : "Sign Up"}
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Authentication;
