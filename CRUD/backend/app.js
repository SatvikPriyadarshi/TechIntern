const express = require('express');
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const productRoutes = require('./routes/productRoutes');
const cors = require('cors');

const app = express();

// Middleware for parsing requests
app.use(express.json({ limit: '60mb' }));
app.use(express.urlencoded({ limit: '60mb', extended: true }));

// Enable CORS
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));

// Database connection
const url = 'mongodb://localhost:27017/product';
async function connectDB() {
  try {
    await mongoose.connect(url);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1); // Exit if unable to connect
  }
}
connectDB();

// Static folder for image uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/', productRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';
  res.status(statusCode).json({
    statusCode,
    status: 'error',
    message,
  });
});

// Start the server
const PORT = 8080;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
