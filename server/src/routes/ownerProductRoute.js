const express = require("express");
const router = express.Router();
const upload = require("../config/multerConfig");
const {
  createProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

// Owner Product CRUD
router.post("/product/create", upload.single("image"), createProduct);
router.put("/product/update/:id", upload.single("image"), updateProduct);
router.delete("/product/delete/:id", deleteProduct);

module.exports = router;
