const Product = require("../model/productModel");

// 🟢 User Controllers (only read)
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔴 Owner Controllers (CRUD)
// Create Product
exports.createProduct = async (req, res) => {
  try {
    const { name, price, description, stock, category, discount } = req.body;

    const product = await Product.create({
      image: req.file ? `/images/${req.file.filename}` : null,
      name,
      price,
      description,
      stock,
      category,
      discount
    });

    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Product
exports.updateProduct = async (req, res) => {
  try {
    const { name, price, description, stock, category, discount } = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      {
        image: req.file ? `/images/${req.file.filename}` : undefined,
        name,
        price,
        description,
        stock,
        category,
        discount
      },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) return res.status(404).json({ message: "Product not found" });

    res.json(updatedProduct);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
