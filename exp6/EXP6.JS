// app.js
const express=require('express');
const app=express();
const port=3000;

app.get('/',(req,res)=>{
  res.send('<h2>THis is Home Page</h2>');
});

app.get('/home',(req,res)=>{
  res.send('<h1>This is Home Page</h1>');
});

// Contact page route
app.get('/contact', (req, res) => {
  res.send('<h2>Contact us at: kavya@example.com</h2>');
});

// Handle undefined routes
app.use((req, res) => {
  res.status(404).send('<h2>404 - Page Not Found</h2>');
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
