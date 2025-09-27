const express = require("express");
const router = express.Router();

// User auth controllers
const { registeredUser, loginUser } = require("../controllers/userController");

// Product controllers (only read for users)
const { getProducts, getProductById } = require("../controllers/productController");

// Test route
router.get("/", (req, res) => {
    res.send("Hello bhai");
});

// 🔹 User Auth Routes
router.post("/register", registeredUser);
router.post("/login", loginUser);

// 🔹 User Product Routes (Read only)
router.get("/product", getProducts);       // get all products
router.get("/product/:id", getProductById); // get single product

module.exports = router;
