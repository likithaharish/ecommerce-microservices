const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    userId: String,
    product: String,
    amount: Number,
    status: {
      type: String,
      default: "created",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);