// index.js

// 1. Import packages
require('dotenv').config();
const express = require('express');
const axios = require('axios');
// 2. Create Express app instance
const app = express();

// 3. Define the port
const PORT = process.env.PORT || 3000;

// 4. ✨ NEW: Create the /me endpoint
app.get('/me', async (req, res) => {
    try {
    // --- All our successful logic will go inside the 'try' block ---

    // ✨ NEW: Call the Cat Facts API
    const catFactApiUrl = 'https://catfact.ninja/fact';
    const apiResponse = await axios.get(catFactApiUrl);
    const catFact = apiResponse.data.fact;
  // Create the timestamp dynamically when the request is received
  const currentTimestamp = new Date().toISOString();

  // Construct the user object from environment variables
  const userProfile = {
    email: process.env.MY_EMAIL,
    name: process.env.MY_NAME,
    stack: process.env.MY_STACK,
  };

  // Build the final JSON response object
  const response = {
    status: 'success',
    user: userProfile,
    timestamp: currentTimestamp,
    fact: catFact, // ✨ NEW: Add the fact here
    // We will add the 'fact' key in the next module
  };

  // Send the JSON response with a 200 OK status
  res.status(200).json(response);
} catch (error) {
    // --- This 'catch' block runs if the API call fails ---
    console.error('Error fetching cat fact:', error.message);

    // Send an error response back to the client
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch a cat fact. Please try again later.',
    });
  }
});

// 5. Start the server
app.listen(PORT, () => {
  console.log(`✅ Server is listening on port ${PORT}`);
});