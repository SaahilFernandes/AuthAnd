// server.js
require('dotenv').config(); // Load environment variables from .env file
const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth.routes');
const protectedRoutes = require('./routes/protected.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to Database
connectDB();

// Middlewares
app.use(express.json()); // To parse JSON bodies

// --- Routes ---
app.get('/', (req, res) => {
    res.send('<h1>Travel Management API</h1>');
});

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api', protectedRoutes); // e.g., /api/users/delete/123

// --- Start Server ---
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});