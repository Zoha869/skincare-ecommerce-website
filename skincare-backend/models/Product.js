const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  image: { type: String },
  inStock: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now } // added createdAt for record keeping
});

module.exports = mongoose.model("Product", productSchema);
