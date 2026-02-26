const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const mongoose = require('mongoose');
const { Pool } = require('pg');
const assignmentRoutes = require('./routes/assignmentRoutes');
const queryRoutes = require('./routes/queryRoutes');
const hintRoutes = require('./routes/hintRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: process.env.PG_USER,
    host: process.env.PG_HOST,
    database: process.env.PG_DATABASE,
    password: process.env.PG_PASSWORD,
    port: process.env.PG_PORT,
});

pool.connect((err) => {
    if (err) {
        console.error('PostgreSQL connection error:', err.stack);
    } else {
        console.log('Connected to PostgreSQL Sandbox.');
    }
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDB Persistence DB.'))
    .catch(err => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => {
    res.send('CipherSQLStudio API is active.');
});

app.use('/api/assignments', assignmentRoutes);

app.use('/api/query', queryRoutes);

app.use('/api/hints', hintRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});