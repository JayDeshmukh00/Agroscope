const express = require('express');
const router = express.Router();
const axios = require('axios');
const jwt = require('jsonwebtoken');
const Listing = require('../models/Listing');
const User = require('../models/User');
const Groq = require('groq-sdk');
require('dotenv').config();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// Middleware to verify token
const auth = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });
    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET).user;
        next();
    } catch (err) {
        res.status(401).json({ msg: 'Token is not valid' });
    }
};

// --- API ROUTES ---

// @route   GET /api/weather
// @desc    Get 5-day weather forecast
router.get('/weather', async (req, res) => {
    try {
        const { lat, lon } = req.query;
        if (!lat || !lon) return res.status(400).json({ error: 'Latitude and longitude are required' });
        
        const apiKey = process.env.OPENWEATHERMAP_API_KEY;
        const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
        
        const response = await axios.get(url);
        res.json(response.data);
    } catch (error) {
        console.error("Weather API Error:", error.message);
        res.status(500).json({ error: 'Failed to fetch weather data' });
    }
});

// @route   GET /api/market-rates
// @desc    Get live, variety-specific crop market rates
router.get('/market-rates', async (req, res) => {
    try {
        const apiKey = process.env.DATA_GOV_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ error: 'Market rate API Key is not configured on the server.' });
        }
        const resourceId = 'e1a7b353-2367-4de8-a9f6-3e8b498a9e07';
        const url = `https://api.data.gov.in/resource/${resourceId}?api-key=${apiKey}&format=json&limit=20&filters[state]=Gujarat`;
        
        const response = await axios.get(url);
        
        if (!response.data.records || response.data.records.length === 0) {
            return res.json([]); // Return empty array if no records found
        }

        const records = response.data.records;
        
        const formattedRates = records.map((record, index) => ({
            id: `${record.market}-${record.commodity}-${index}`,
            crop: record.commodity,
            variety: record.variety,
            market: record.market,
            minPrice: parseInt(record.min_price, 10) || 0,
            maxPrice: parseInt(record.max_price, 10) || 0,
        }));

        res.json(formattedRates);
    } catch (error) {
        console.error("Market Rate API Error:", error.response ? error.response.data : error.message);
        res.status(500).json({ error: 'Failed to fetch market rates' });
    }
});

// @route   POST /api/chat
// @desc    Get response from Groq AI chatbot with language support
router.post('/chat', auth, async (req, res) => {
    try {
        const { message, history, language } = req.body;
        if (!message) return res.status(400).json({ error: 'Message is required' });

        const systemPrompt = language === 'hindi' 
            ? "आप भारतीय किसानों के लिए एक सहायक कृषि सहायक हैं। आपका नाम एग्रो असिस्टेंट है। संक्षिप्त, व्यावहारिक सलाह दें और हमेशा हिंदी में जवाब दें।"
            : "You are a helpful agricultural assistant for Indian farmers. Your name is Agro Assistant. Provide concise, practical advice and always respond in English.";

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                ...history,
                { role: "user", content: message },
            ],
            model: "llama3-8b-8192",
        });

        res.json({ reply: chatCompletion.choices[0]?.message?.content || "Sorry, I couldn't process that." });
    } catch (error) {
        console.error("Groq API Error:", error);
        res.status(500).json({ error: 'Failed to get response from AI assistant' });
    }
});


// ... (rest of the routes for marketplace, profile, etc. remain the same) ...
router.get('/marketplace', auth, async (req, res) => {
    try {
        const listings = await Listing.find().sort({ date: -1 });
        res.json(listings);
    } catch (err) { res.status(500).send('Server Error'); }
});

router.post('/marketplace', auth, async (req, res) => {
    const { title, price, type, location } = req.body;
    try {
        const user = await User.findById(req.user.id).select('-password');
        const newListing = new Listing({
            title, price, type, location,
            user: req.user.id,
            sellerName: user.name,
            image: `https://placehold.co/600x400/a7f3d0/166534?text=${title.replace(/\s/g, '+')}`
        });
        const listing = await newListing.save();
        res.json(listing);
    } catch (err) { res.status(500).send('Server Error'); }
});

router.delete('/marketplace/:id', auth, async (req, res) => {
    try {
        let listing = await Listing.findById(req.params.id);
        if (!listing) return res.status(404).json({ msg: 'Listing not found' });
        if (listing.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }
        await Listing.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Listing removed' });
    } catch (err) { res.status(500).send('Server Error'); }
});

router.get('/profile', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (err) { res.status(500).send('Server Error'); }
});

router.put('/profile', auth, async (req, res) => {
    const { name, location } = req.body;
    const profileFields = {};
    if (name) profileFields.name = name;
    if (location) profileFields.location = location;
    try {
        let user = await User.findByIdAndUpdate(
            req.user.id,
            { $set: profileFields },
            { new: true }
        ).select('-password');
        res.json(user);
    } catch (err) { res.status(500).send('Server Error'); }
});

module.exports = router;
