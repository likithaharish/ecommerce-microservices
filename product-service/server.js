const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors'); // <-- Add this
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors()); // <-- Add this
app.use(express.json());

// Routes
app.use('/products', require('./routes/productRoutes'));

app.listen(4001, () => {
    console.log('Product Service running on port 4001');
});