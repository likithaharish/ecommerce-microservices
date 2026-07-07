const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// Routes
app.use('/payments', require('./routes/paymentRoutes'));

const PORT = process.env.PORT || 4003;

app.listen(PORT, () => {
  console.log(`Payment Service running on port ${PORT}`);
});
