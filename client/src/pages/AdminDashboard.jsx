import React, { useState, useEffect } from "react";
import { Link, Routes, Route } from "react-router-dom";
import axios from "axios";
import MenuIcon from "@mui/icons-material/Menu";


// Components for different sections
const DashboardHome = () => <h2 className="text-2xl font-bold">📊 Dashboard Overview</h2>;
const Products = () => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    stock: "",
    category: "",
    discount: "",
    image: null,
  });
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:3000/users/product");
    setProducts(res.data);
  };

  // Handle input change
  const handleChange = (e) => {
    if (e.target.name === "image") {
      setForm({ ...form, image: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  // Create or Update Product
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(form).forEach((key) => {
      data.append(key, form[key]);
    });

    if (editingId) {
      // Update
      await axios.put(
        `http://localhost:3000/owner/product/update/${editingId}`,
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setEditingId(null);
    } else {
      // Create
      await axios.post("http://localhost:3000/owner/product/create", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    }

    await fetchProducts();

    // Reset form
    setForm({
      name: "",
      price: "",
      description: "",
      stock: "",
      category: "",
      discount: "",
      image: null,
    });
  };

  // Delete product
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    await axios.delete(`http://localhost:3000/owner/product/delete/${id}`);
    await fetchProducts();
  };

  // Start editing
  const handleEdit = (product) => {
    setForm({
      name: product.name,
      price: product.price,
      description: product.description,
      stock: product.stock,
      category: product.category,
      discount: product.discount,
      image: null, // don’t auto-fill image
    });
    setEditingId(product._id);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-pink-600">🧵 Add / Edit Product</h2>

      {/* Product Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-lg border-4 border-pink-200 space-y-4 max-w-lg"
      >
        {/* Name */}
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter product name"
          className="w-full border-2 border-pink-200 rounded-lg p-2"
          required
        />

        {/* Price */}
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Enter price"
          className="w-full border-2 border-pink-200 rounded-lg p-2"
          required
        />

        {/* Description */}
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Enter product description"
          className="w-full border-2 border-pink-200 rounded-lg p-2"
          required
        ></textarea>

        {/* Stock */}
        <input
          type="number"
          name="stock"
          value={form.stock}
          onChange={handleChange}
          placeholder="Enter stock quantity"
          className="w-full border-2 border-pink-200 rounded-lg p-2"
          required
        />

        {/* Category */}
        <input
          type="text"
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Enter category"
          className="w-full border-2 border-pink-200 rounded-lg p-2"
          required
        />

        {/* Discount */}
        <input
          type="number"
          name="discount"
          value={form.discount}
          onChange={handleChange}
          placeholder="Enter discount %"
          className="w-full border-2 border-pink-200 rounded-lg p-2"
          required
        />

        {/* Image */}
        <input
          type="file"
          name="image"
          onChange={handleChange}
          className="w-full border-2 border-pink-200 rounded-lg p-2"
          required
        />

        {/* Submit */}
        <button
          type="submit"
          className="bg-gradient-to-r from-pink-400 to-purple-400 text-white font-bold px-6 py-2 rounded-lg shadow-md hover:scale-105 transition"
        >
          {editingId ? "✏️ Update Product" : "➕ Add Product"}
        </button>
      </form>

      {/* Product List */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p._id}
            className="bg-white p-4 rounded-xl shadow-md border border-pink-100"
          >
            <img
              src={`http://localhost:3000${p.image}`}
              alt={p.name}
              className="h-32 w-full object-cover rounded-lg mb-3"
            />
            <h3 className="font-bold text-lg">{p.name}</h3>
            <p className="text-gray-600">{p.price} PKR.</p>
            <p className="text-sm">{p.description}</p>

            {/* Buttons */}
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => handleEdit(p)}
                className="bg-blue-500 text-white px-3 py-1 rounded-lg"
              >
                ✏️ Edit
              </button>
              <button
                onClick={() => handleDelete(p._id)}
                className="bg-red-500 text-white px-3 py-1 rounded-lg"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
const Orders = () => <h2 className="text-2xl font-bold">📦 Manage Orders</h2>;
const Users = () => <h2 className="text-2xl font-bold">👩‍🧑 Manage Users</h2>;
const Settings = () => <h2 className="text-2xl font-bold">⚙️ Settings</h2>;

const AdminDashboard = () => {

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
      {/* Sidebar */}
      <aside className="w-72 bg-gradient-to-b from-pink-400 via-purple-400 to-blue-400 text-white p-8 rounded-r-3xl shadow-xl">
        <a href="/">
          <img
            src="/image.png"
            alt="logo"
            className="h-16 w-auto object-contain rounded-full cursor-pointer"
          />
        </a>
        <nav>
          <ul className="space-y-6 text-lg font-medium">
            <li>
              <Link to="/admin-dashboard" className="hover:text-yellow-200 transition">
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/admin-dashboard/products" className="hover:text-yellow-200 transition">
                Products
              </Link>
            </li>
            <li>
              <Link to="/admin-dashboard/orders" className="hover:text-yellow-200 transition">
                Orders
              </Link>
            </li>
            <li>
              <Link to="/admin-dashboard/users" className="hover:text-yellow-200 transition">
                Users
              </Link>
            </li>
            <li>
              <Link to="/admin-dashboard/settings" className="hover:text-yellow-200 transition">
                Settings
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <h1 className="text-4xl font-bold text-gray-700 mb-10">
          Welcome, Crochet Store
        </h1>

        <Routes>
          <Route path="/" element={<DashboardHome />} />
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="users" element={<Users />} />
          <Route path="settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
};

export default AdminDashboard;
