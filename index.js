require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('Connected to MongoDB');
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}).catch(err => {
  console.error('Connection error', err);
  process.exit(1);
});

const authRoutes = require('./routes/authRoutes');
const linkRoutes = require('./routes/linkRoutes');
const statsRoutes = require('./routes/statsRoutes');

app.use(authRoutes);
app.use(linkRoutes);
app.use(statsRoutes);

app.get('/', (req, res) => {
    res.send('Hello World!');
});
