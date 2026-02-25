const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3000;

app.use(express.static('public'));

app.get('/api/users', async (req, res) => {
  try {
    const response = await axios.get('http://backend:5000/users');
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

app.listen(PORT, () => console.log(`Frontend running on port ${PORT}`));
