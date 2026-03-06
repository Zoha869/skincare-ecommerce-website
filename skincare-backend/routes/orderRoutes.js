const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// POST /api/orders - create a new order
router.post("/", async (req, res) => {
  try {
    const order = new Order(req.body); // req.body should contain customer + items + totalAmount
    const savedOrder = await order.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to place order", error: err.message });
  }
});

// GET /api/orders/:id - fetch a single order by ID
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.status(200).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch order", error: err.message });
  }
});

module.exports = router;
