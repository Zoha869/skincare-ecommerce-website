const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const multer = require("multer");
const path = require("path");

// Multer config for image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// GET all products or by category
router.get("/", async (req, res) => {
  const category = req.query.category;
  try {
    const products = category ? await Product.find({ category }) : await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new product
router.post("/", upload.single("image"), async (req, res) => {
  const { name, category, price, description } = req.body;
  const image = req.file ? req.file.filename : null;

  const newProduct = new Product({ name, category, price, description, image });
  try {
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
