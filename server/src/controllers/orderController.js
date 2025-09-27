const Order = require("../model/orderModel");
const User = require("../model/userModel");
const Product = require("../model/productModel");

// Create Order
exports.createOrder = async (req, res) => {
  try {
    const userId = req.user._id; // assume req.user set by auth middleware
    const { productId, quantity } = req.body;

    // Product details nikaal lo
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Order create karo
    const order = new Order({
      user: userId,
      products: [
        {
          product: product._id,
          name: product.name,
          price: product.price,
          quantity,
        },
      ],
      totalAmount: product.price * quantity,
    });

    await order.save();

    // User ke orders array me bhi push kar do
    await User.findByIdAndUpdate(userId, { $push: { orders: order._id } });

    res.status(201).json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};
