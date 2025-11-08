const express = require('express');
const router = express.Router();
const { getBusinessDetails, createBusinessDetails, updateBusinessDetails } = require('../controllers/businessController');


router.post('/createBusiness', createBusinessDetails);
router.get('/getBusinessData', getBusinessDetails);
router.put('/updateBusiness', updateBusinessDetails); 

module.exports = router;
