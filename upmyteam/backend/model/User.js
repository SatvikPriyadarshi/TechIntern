const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    businessName: {
        type: String,
        required: true,
    },
    businessLogo: {
        type: String, 
        required: true,
    },
    businessType: {
        type: String,
        required: true,
    },
    businessAddress: {
        type: String,
        required: true,
    },
    isPresent:{
        type: Boolean,
        default: false,
    },
});

const User = mongoose.model('Settings', userSchema);

module.exports = User;
