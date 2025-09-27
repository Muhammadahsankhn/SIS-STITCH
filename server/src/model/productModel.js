const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    image: {
      type: String, // path or URL of image
      required: true,
    },
    name: {
      type: String,
      required: true,
      minLength: 3,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      trim: true,
      required: true,
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
    },
    category: {
      type: String,
      trim: true,
      required: true,
    },
    discount: {
      type: Number,
      default: 0,
    },
    Orders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
