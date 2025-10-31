// Simple Express server for "Ask Gemini" demo (moved into backend/)
// - Loads environment variables with dotenv
// - Serves static files from ../frontend/public
// - Exposes POST /ask which forwards questions to the Gemini API

require('dotenv').config({ path: './.env' }); // load backend/.env
const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware: parse JSON bodies and serve static frontend files
app.use(express.json());
// Serve files from the frontend/public directory (relative to backend/)
app.use(express.static(path.join(__dirname, '..', 'frontend', 'public')));

// POST /ask - receives { question: string } from frontend
app.post('/ask', async (req, res) => {
  try {
    const { question } = req.body;
    if (!question || typeof question !== 'string') {
      return res.status(400).json({ error: 'Please provide a question string in the request body.' });
    }

    // Read Gemini configuration from environment
    const apiUrl = process.env.GEMINI_API_URL; // e.g. https://api.example.com/v1/generate
    const apiKey = process.env.GEMINI_API_KEY; // Keep this secret in your .env file

    if (!apiUrl || !apiKey) {
      return res.status(500).json({ error: 'Gemini API URL or API key is not configured on the server.' });
    }

    // Build request payload for the Gemini API. Different Gemini endpoints expect
    // different request shapes; update this body to match the API you're calling.
    const payload = {
      prompt: question,
      max_output_tokens: 256
    };

    // Send request to Gemini API using axios
    const response = await axios.post(apiUrl, payload, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      timeout: 20000
    });

    let aiText = null;
    const data = response.data;
    if (!data) aiText = '';
    if (!aiText && typeof data === 'string') aiText = data;
    if (!aiText && data.output) aiText = Array.isArray(data.output) ? data.output[0]?.content || '' : data.output;
    if (!aiText && data.reply) aiText = data.reply;
    if (!aiText && data.text) aiText = data.text;
    if (!aiText && data.generated_text) aiText = data.generated_text;
    if (!aiText) aiText = JSON.stringify(data);

    // Send the AI-generated answer back to the frontend as JSON
    res.json({ answer: aiText });
  } catch (err) {
    console.error('Error in /ask:', err?.response?.data || err.message || err);
    res.status(500).json({ error: 'Failed to get a response from the Gemini API.' });
  }
});

// For single-page apps: serve index.html for unknown GET routes (optional)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Ask Gemini backend listening on http://localhost:${PORT}`);
});
