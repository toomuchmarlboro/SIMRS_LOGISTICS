// SIM RS - Hospital Logistics Management System
// Express.js Server

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes placeholder
app.get('/', (req, res) => {
    res.json({
        message: 'SIM RS Logistics Management System API',
        version: '1.0.0',
        status: 'running'
    });
});

// API Routes (to be implemented)
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Dashboard Statistics Routes (placeholder)
app.get('/api/items/count', (req, res) => {
    // TODO: Implement database query
    res.json({ count: 0 });
});

app.get('/api/stock/low', (req, res) => {
    // TODO: Implement database query
    res.json({ count: 0 });
});

app.get('/api/batches/expiring', (req, res) => {
    // TODO: Implement database query
    res.json({ count: 0 });
});

app.get('/api/purchase-orders/pending', (req, res) => {
    // TODO: Implement database query
    res.json({ count: 0 });
});

// Start server
app.listen(PORT, () => {
    console.log(`SIM RS Server is running on http://localhost:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;

