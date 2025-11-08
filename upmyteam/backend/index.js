const express = require('express');
const cors = require('cors');  // Import CORS middleware
const connectDB = require('./config/dbConfig');
const businessRoute = require('./routes/businessRoute');
const app = express();

// Connect to MongoDB
connectDB();

// Middleware to parse JSON request bodies  
app.use(express.json());

// Enable CORS
app.use(cors());

// Use business route
app.use('/', businessRoute);

const port = process.env.PORT || 3002;  // Correct the environment variable name
app.listen(port, () => console.log(`Server is running on port ${port}`));
