const express = require('express');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(express.json());

// Forward product requests
app.use('/products', async (req, res) => {
    try {
        const response = await axios({
            method: req.method,
            url: `http://localhost:4001${req.originalUrl}`,
            data: req.body
        });
        res.status(response.status).send(response.data);
    } catch (err) {
        if (err.response) {
            res.status(err.response.status).send(err.response.data);
        } else {
            res.status(500).send({ error: 'Service unavailable' });
        }
    }
});

// Forward order requests
app.use('/orders', async (req, res) => {
    try {
        const response = await axios({
            method: req.method,
            url: `http://localhost:4002${req.originalUrl}`,
            data: req.body
        });
        res.status(response.status).send(response.data);
    } catch (err) {
        if (err.response) {
            res.status(err.response.status).send(err.response.data);
        } else {
            res.status(500).send({ error: 'Service unavailable' });
        }
    }
});

app.listen(process.env.PORT, () => {
    console.log(`API Gateway running on port ${process.env.PORT}`);
});
