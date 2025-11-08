const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const url = process.env.MONGODB_URI || 'mongodb://localhost:27017/yourdbname';
        await mongoose.connect(url, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('Could not connect to MongoDB:', err);
        process.exit(1);
    }
};

module.exports = connectDB;
