const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config(); // ✅ Load environment variables

const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const authRoutes = require("./routes/authRoutes");
const Product = require("./models/Product");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Seed route
app.get("/api/seed", async (req, res) => {
  try {
    const products = require("./seedProducts");
    await Product.deleteMany();
    await Product.insertMany(products);
    res.send("Database seeded successfully");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Routes
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

// ✅ MongoDB Atlas connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Atlas Connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

// ✅ Use environment PORT
const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);