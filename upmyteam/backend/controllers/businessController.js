const User = require('../model/User');
const upload = require('../config/multerConfig');
const checkValid = require('../utils/validators');

// Controller function to get business details
const getBusinessDetails = async (req, res) => {
    try {
        const user = await User.findOne({});
        if (!user) {
            return res.status(404).json({ message: 'No business details found' });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// Controller function to create business details
const createBusinessDetails = async (req, res) => {
    try {
        upload(req, res, async (err) => {
            if (err) {
                return res.status(400).json({ message: err.message });
            }
            
            const { businessName, businessType, businessAddress } = req.body;
            
 
            if (!businessName || !businessType || !businessAddress) {
                return res.status(400).json({ message: 'All fields are required' });
            }

            // Validate fields to ensure no numbers are present
            checkValid(businessName, 'Business Name');
            checkValid(businessType, 'Business Type');
            checkValid(businessAddress, 'Business Address');
            
            const businessLogo = req.file ? req.file.filename : '';
            
            const newUser = new User({
                businessName,
                businessLogo,
                businessType,
                businessAddress,
            });

            await newUser.save();
            res.json({ message: 'Business details created successfully!', user: newUser });
        });
    } catch (error) {
        res.status(500).json({ message: error.message || 'Server error' });
    }
};

// Controller function to update business details
const updateBusinessDetails = async (req, res) => {
    try {
        upload(req, res, async (err) => {
            if (err) {
                return res.status(400).json({ message: err.message });
            }
            
            const { businessName, businessType, businessAddress } = req.body;
            
            // Validate required fields
            if (!businessName || !businessType || !businessAddress) {
                return res.status(400).json({ message: 'All fields are required' });
            }

            // Validate fields to ensure no numbers are present
            checkValid(businessName, 'Business Name');
            checkValid(businessType, 'Business Type');
            checkValid(businessAddress, 'Business Address');
            
            const businessLogo = req.file ? req.file.filename : '';
            
            const update = {
                businessName,
                businessLogo,
                businessType,
                businessAddress,
            };

            const user = await User.findOneAndUpdate({}, update, { new: true, upsert: true });
            res.json({ message: 'Business details updated successfully!', user });
        });
    } catch (error) {
        res.status(500).json({ message: error.message || 'Server error' });
    }
};

module.exports = {
    getBusinessDetails,
    createBusinessDetails,
    updateBusinessDetails
};
