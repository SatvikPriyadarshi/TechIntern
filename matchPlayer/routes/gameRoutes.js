const express = require('express');
const router = express.Router();
const {orginalData,transFormData } = require('../controllers/gameController');
router.get('/getData', orginalData);// for the api data 
router.get('/newApi', transFormData);// for new api data which is created on based upon some conditions 
module.exports = router;
