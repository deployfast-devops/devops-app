const express = require('express');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const PORT = 5000;

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

app.get('/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database query failed' });
  }
});

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
app.get('/hello', (req, res) => res.send('Hello DevOps!'));
