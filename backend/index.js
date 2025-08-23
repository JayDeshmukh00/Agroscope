// --- 1. IMPORTS ---
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

// --- 2. SETUP ---
const app = express();
const PORT = process.env.PORT || 5001;

// Use the FRONTEND_URL from your .env file
const frontendURL = process.env.FRONTEND_URL || "http://localhost:3000";

// --- 3. DATABASE CONNECTION ---
connectDB(); // Initialize and connect to the database

// --- 4. MIDDLEWARE ---
app.use(cors({
    origin: frontendURL, // Secure CORS setup
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- 5. API ROUTES ---
app.use('/auth', require('./routes/auth'));
app.use('/api', require('./routes/api'));

// --- 6. HEALTH CHECK ROUTE ---
app.get('/', (req, res) => {
    res.status(200).send('Agroscope API is running 🚀');
});

// --- 7. START SERVER ---
// MODIFIED FOR RENDER: Added '0.0.0.0' as the host
app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Server is running on port ${PORT}`);
});