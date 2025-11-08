const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.post('/create', productController.createProduct);
router.get('/read', productController.getProducts);
router.put('/update/:id', productController.updateProduct);
router.delete('/delete/:id', productController.deleteProduct);
router.delete('/delete-multiple', productController.deleteMultipleProducts);
router.post('/bulk',productController.bulkInsert);
router.get('/aboutDb',productController.aboutDb);

// router.get('/allPage',productController.getAllPage);
// router.get('/paginate',productController.aboutDb);
// router.get('/filter',productController.filterQuery);
// router.post('/upload',productController.uploadImageFile);





module.exports = router;



