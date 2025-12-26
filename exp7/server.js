const express = require('express');
const bodyParser = require('body-parser');
const { MongoClient } = require('mongodb');
const path = require('path');


const app = express();
const port = 3000;
const url = 'mongodb://127.0.0.1:27017';
const dbName = 'testdata';

app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Helper function to connect to MongoDB and return collection
async function getCollection() {
  const client = new MongoClient(url);
  await client.connect();
  const db = client.db(dbName);
  const collection = db.collection('personalinfo');
  return { client, collection };
}



// Add new data
app.post('/submit', async (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) return res.send('All fields are required!');
  try {
    const { client, collection } = await getCollection();
    await collection.insertOne({ name, email, phone });
    client.close();
    res.send('Data saved successfully!');
  } catch {
    res.status(500).send('Error saving data');
  }
});



// Update existing data by email
app.post('/update', async (req, res) => {
  const { email, name, phone } = req.body;
  if (!email) return res.send('Email is required for update!');
  try {
    const { client, collection } = await getCollection();
    const result = await collection.updateOne(
      { email },
      { $set: { name, phone } }
    );
    client.close();
    res.send(result.matchedCount ? 'Data updated successfully!' : 'No record found with this email.');
  } catch {
    res.status(500).send('Error updating data');
  }
});

app.post('/delete',async (req,res)=>
{
  const {email}=req.body;
  if(!email)
    return res.send("Email Required");
  try{
    const {client ,collection}=await getCollection();
    const result =await collection.deleteOne({email});
    client.close();
    res.send(result.deletedCount?"Deleted successfully":'No record found');
  }
  catch{
    res.status(500).send('Error Deleting');
  }
});



app.post('/display', async (req, res) => {
  const { email } = req.body;
  if (!email) return res.send("Email is required to fetch data");

  try {
    const { client, collection } = await getCollection();
    const result = await collection.findOne({ email });
    client.close();
    if (result) {
      res.send(`
        <h2>User Details</h2>
        <p><strong>Name:</strong> ${result.name}</p>
        <p><strong>Email:</strong> ${result.email}</p>
        <p><strong>Phone:</strong> ${result.phone}</p>
      `);
    } else {
      res.send("No record found with this email.");
    }
  } catch (error) {
    console.error("Error fetching data:", error);
    res.status(500).send("Error fetching data");
  }
});


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
