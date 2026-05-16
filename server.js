require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");

const User = require("./models/User");
const Order = require("./models/Order");

const app = express();
app.use(express.json());

// Connect DB
connectDB();

/* =========================
   CREATE USER
========================= */
app.post("/users", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   CREATE ORDER
========================= */
app.post("/orders", async (req, res) => {
  try {
    const order = await Order.create(req.body);
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   GET ORDERS + POPULATE USER
========================= */
app.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().populate("user");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   START SERVER
========================= */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
