const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const { connectRedis } = require("./config/redis");

dotenv.config();

connectDB();
connectRedis();

const app = express();
app.use(express.json());

app.use("/orders", require("./routes/orderRoutes"));

const PORT = process.env.PORT || 4002;

app.listen(PORT, () =>
  console.log(`Order Service running on port ${PORT}`)
);