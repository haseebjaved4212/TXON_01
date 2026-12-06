const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON request bodies
app.use(express.json());

// Serve static files (index.html, style.css, script.js) from the root directory
app.use(express.static(path.join(__dirname)));

// Handle contact form submissions
app.post('/send-message', (req, res) => {
  const { name, email, message } = req.body || {};

  // Validate that all required fields are present and non-empty
  const isMissingField =
    typeof name !== 'string' ||
    !name.trim() ||
    typeof email !== 'string' ||
    !email.trim() ||
    typeof message !== 'string' ||
    !message.trim();

  if (isMissingField) {
    return res.status(400).json({
      success: false,
      message: 'Please fill in all fields.',
    });
  }

  // Log the received message to the server console
  console.log('New Portfolio Message Received:', {
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
    receivedAt: new Date().toISOString(),
  });

  // Send success response back to the client
  return res.json({
    success: true,
    message: 'Message Received!',
  });
});

// Start the Express server
app.listen(PORT, () => {
  console.log(`Portfolio server running at http://localhost:${PORT}`);
});
