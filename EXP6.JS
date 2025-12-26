const express=require('express');
const app=express();
const port = 3000;

app.get('/',(req,res)=>{
    res.send('Hello EveryBody');
})
// About page route
app.get('/about', (req, res) => {
  res.send('<h2>This is the About Page.</h2>');
});

// Contact page route
app.get('/contact', (req, res) => {
  res.send('<h2>Contact us at: kavya@example.com</h2>');
});

// Handle undefined routes
app.use((req,res)=>
{
    res.status(404).send("File not found");
})

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
