require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require("cors");
const session = require("express-session");
const MongoStore = require("connect-mongo");

const app = express();
app.use(express.json());
app.use(cors({
  origin: ["http://127.0.0.1:5500", "http://localhost:5500", "null"],
  credentials: true
}));

app.use(session({
  secret: process.env.SESSION_SECRET || "dev_secret",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI
  }),
  cookie: {
    httpOnly: true,
    sameSite: "lax",
    secure: false
  }
}));

const path = require('path');

app.use(express.static(path.join(__dirname, '../frontend')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend'));
});
app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dashboard.html'));
});

app.get('/task', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/task.html'));
});

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB Atlas'))
    .catch(err => console.error('Connection error:', err));

app.use('/api/users',    require('./routes/users'));
app.use('/api/subjects', require('./routes/subjects'));
app.use('/api/tasks',    require('./routes/tasks'));
app.use('/api/taskitems', require('./routes/taskItem'));

app.listen(3000, () => console.log('Server running on port 3000'));