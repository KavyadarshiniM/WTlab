const express = require('express');
const bodyParser = require('body-parser');
const { Pool } = require('pg');
const path = require('path');
const app = express();
const port = 3000;
const pool = new Pool({
user: 'postgres', // your PostgreSQL username
host: 'localhost',
database: 'testdata', // make sure the DB is created
password: 'kavya123', // your PostgreSQL password
port: 5432,
});
app.use(bodyParser.urlencoded({ extended: true }));
// Create table if not exists
pool.query(`
CREATE TABLE IF NOT EXISTS personalinfo (
id SERIAL PRIMARY KEY,
name VARCHAR(100),
email VARCHAR(100) UNIQUE,
phone VARCHAR(20)
)
`, (err) => {
if (err) {
console.error('Error creating table:', err);
} else {
console.log('Table checked/created');
}
});
app.get('/', (req, res) => {
res.sendFile(path.join(__dirname, 'index.html'));
});
app.post('/submit', async (req, res) => {
const { name, email, phone } = req.body;
try {
await pool.query('INSERT INTO personalinfo (name, email, phone) VALUES ($1, $2, $3)', [name, email, phone]);
res.send('Data added!');
} catch (err) {
res.send('Error inserting data.');
}
});
app.post('/update', async (req, res) => {
const { email, name, phone } = req.body;
try {
const result = await pool.query('UPDATE personalinfo SET name=$1, phone=$2 WHERE email=$3', [name, phone, email]);
if (result.rowCount === 0) return res.send('No record found.');
res.send('Updated!');
} catch (err) {
res.send('Error updating.');
}
});
app.post('/delete', async (req, res) => {
const { email } = req.body;
try {
const result = await pool.query('DELETE FROM personalinfo WHERE email=$1', [email]);
if (result.rowCount === 0) return res.send('No record to delete.');
res.send('Deleted!');
} catch (err) {
res.send('Error deleting.');
}
});
app.listen(port, () => {
console.log(`Server running at http://localhost:${port}`);
});
