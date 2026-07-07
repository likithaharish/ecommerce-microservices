const Order = require("../models/orderModel");
const { redisClient } = require("../config/redis");

/* ---------- CREATE ORDER ---------- */
exports.createOrder = async (req, res) => {
  try {
    const order = await Order.create(req.body);

    await redisClient.set(
      `order:${order._id}`,
      JSON.stringify(order),
      { EX: 3600 }
    );

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ---------- READ ORDER ---------- */
exports.getOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const cachedOrder = await redisClient.get(`order:${id}`);
    if (cachedOrder) {
      console.log("From Redis");
      return res.json(JSON.parse(cachedOrder));
    }

    const order = await Order.findById(id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    await redisClient.set(`order:${order._id}`, JSON.stringify(order), {
      EX: 3600,
    });

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ---------- UPDATE ORDER ---------- */
exports.updateOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedOrder = await Order.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    if (!updatedOrder)
      return res.status(404).json({ message: "Order not found" });

    await redisClient.set(
      `order:${id}`,
      JSON.stringify(updatedOrder),
      { EX: 3600 }
    );

    res.json(updatedOrder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ---------- DELETE ORDER ---------- */
exports.deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedOrder = await Order.findByIdAndDelete(id);
    if (!deletedOrder)
      return res.status(404).json({ message: "Order not found" });

    await redisClient.del(`order:${id}`);

    res.json({ message: "Order deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};