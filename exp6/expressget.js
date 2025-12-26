// index.js

const express = require('express');
const path = require('path');
const app = express();

// Middleware to parse form data from POST request
app.use(express.urlencoded({ extended: true }));

// Route to serve the HTML form
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'expressform.html'));
});

// Handle GET form submission
app.get('/getForm', (req, res) => {
  const name = req.query.name;
  res.send(`✅ GET Method: Hello, ${name}!`);
});

// Handle POST form submission
app.post('/postForm', (req, res) => {
  const name = req.body.name;
  res.send(`✅ POST Method: Hello, ${name}!`);
});

// Start the server
app.listen(3000, () => {
  console.log('🚀 Server running at http://localhost:3000');
});
