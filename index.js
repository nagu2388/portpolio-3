const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { initDb } = require('./database');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Database
initDb();

// Basic Routes (Placeholders)
app.get('/', (req, res) => {
    res.send('Verified Skill-Portfolio API is running...');
});

// Import and use routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/workers', require('./routes/workers'));
app.use('/api/jobs', require('./routes/jobs'));
app.use('/api/ratings', require('./routes/ratings'));

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
