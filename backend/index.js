require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB Atlas'))
    .catch(err => console.error('Connection error:', err));

app.use('/api/users',    require('./routes/users'));
app.use('/api/subjects', require('./routes/subjects'));
app.use('/api/tasks',    require('./routes/tasks'));

app.get('/', (req, res) => {
    res.json({ message: 'API is running' });
});

app.listen(3000, () => console.log('Server running on port 3000'));