const fs = require('fs');
const path = require('path');
const multer = require('multer');
const mongoose = require('mongoose');
const ProductDetails = require('../models/productModel'); 

const tempUploadFolder = path.resolve('./tempUploads');
const finalUploadFolder = path.resolve('./uploads');

if (!fs.existsSync(tempUploadFolder)) {
    fs.mkdirSync(tempUploadFolder, { recursive: true });
}
if (!fs.existsSync(finalUploadFolder)) {
    fs.mkdirSync(finalUploadFolder, { recursive: true });
}

const tempStorage = multer.diskStorage({
    destination: tempUploadFolder, 
    filename: function (req, file, cb) {
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: tempStorage,
    limits: { fileSize: 2000000 }, 
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    }
}).single('Image'); 

function checkFileType(file, cb) {
    const filetypes = /jpeg|jpg|png|gif/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb('Error: Images Only!');
    }
}

function moveFileToFinalDestination(filePath, callback) {
    console.log('Attempting to move file:', filePath);
    const fileName = path.basename(filePath);
    const finalPath = path.join(finalUploadFolder, fileName);
    console.log('Moving file to:', finalPath);

    fs.rename(filePath, finalPath, (err) => {
        if (err) {
            console.log('File move error:', err);
        }
        callback(err);
    });
}

// Create product 
exports.createProduct = async (req, res) => {
    upload(req, res, async (err) => {
        if (err) {
            console.log('Multer error:', err);
            return res.status(400).json({ status: false, message: err });
        }
        if (!req.file) {
            console.log('File not uploaded');
            return res.status(400).json({ status: false, message: "Please select a file to upload." });
        }

        console.log('Form data:', req.body);
        console.log('Uploaded file:', req.file);

        const { Name, desc, AssignDate, SubmisionDate, AssignTo } = req.body;

        if (!Name || typeof Name !== 'string' || Name.length > 200) {
            return res.status(400).json({
                status: false,
                error: 'Invalid name: Please enter a valid text that’s no longer than 200 characters'
            });
        }
        if (!desc || typeof desc !== 'string') {
            return res.status(400).json({
                status: false,
                error: "Invalid Description: Please make sure to enter text in the description field."
            });
        }
        if (!AssignDate || typeof AssignDate !== 'string') {
            return res.status(400).json({
                status: false,
                error: "Invalid Assign Date: Please provide a valid date in text format."
            });
        }
        if (AssignTo && isNaN(AssignTo)) {
            return res.status(400).json({
                status: false,
                error: "Invalid Assignee: Please enter a valid number."
            });
        }
        if (!SubmisionDate || !Date.parse(SubmisionDate)) {
            return res.status(400).json({
                status: false,
                error: "Invalid Submission Date: Please enter a valid date."
            });
        }

        try {
            const newProduct = new ProductDetails({
                Name,
                desc,
                AssignDate,
                AssignTo,
                SubmisionDate,
                Image: req.file.filename
            });

            const savedProduct = await newProduct.save();

            moveFileToFinalDestination(req.file.path, (err) => {
                if (err) {
                    console.log('Failed to move image to final destination:', err);
                    return res.status(500).json({
                        status: false,
                        error: "Server error: failed to save the image. Please try again."
                    });
                }

                res.status(201).json({
                    status: true,
                    msg: "Success! Your product has been created with the image uploaded.",
                    data: {
                        newProducts: [
                            {
                                id: savedProduct._id,
                                name: savedProduct.Name,
                                description: savedProduct.desc,
                                assignDate: savedProduct.AssignDate,
                                assignTo: savedProduct.AssignTo,
                                submissionDate: savedProduct.SubmisionDate,
                                imageUrl: savedProduct.Image
                            }
                        ]
                    }
                });
            });
        } catch (error) {
            console.log('Error:', error);
            res.status(500).json({
                status: false,
                error: "We're sorry! There was a server error, and we couldn't create the product. Please try again soon.",
                data: []
            });
        }
    });
};

// Update an existing product
exports.updateProduct = async (req, res) => {
    upload(req, res, async (err) => {
        if (err) return res.status(400).json({ message: err });

        const { id } = req.params;
        const updateData = {};
        const { Name, desc, AssignDate, AssignTo, SubmisionDate } = req.body;
        if (Name) {
            if (typeof Name !== 'string' || Name.length > 200) {
                return res.status(400).json({ status: false, error: 'Invalid Name: should be a string and not exceed 200 characters.' });
            }
            updateData.Name = Name;
        }
        if (desc) {
            if (typeof desc !== 'string') {
                return res.status(400).json({ status: false, error: "Invalid Description: Please make sure to enter text in the description field." });
            }
            updateData.desc = desc;
        }
        if (AssignDate) {
            if (typeof AssignDate !== 'string') {
                return res.status(400).json({ status: false, error: "Invalid Assign Date: Please provide a valid date in text format." });
            }
            updateData.AssignDate = AssignDate;
        }
        if (AssignTo) {
            const assignToNumber = Number(AssignTo);
            if (isNaN(assignToNumber)) {
                return res.status(400).json({ status: false, error: "Invalid Assignee: Please enter a valid number." });
            }
            updateData.AssignTo = assignToNumber;
        }
        if (SubmisionDate) {
            if (!Date.parse(SubmisionDate)) {
                return res.status(400).json({ status: false, error: "Invalid Submission Date: Please enter a valid date." });
            }
            updateData.SubmisionDate = SubmisionDate;
        }

        try {
            const product = await ProductDetails.findById(id);
            if (!product) {
                return res.status(404).json({ status: false, error: "Sorry, we couldn't find the product you're looking for." });
            }

            if (req.file) {
                const oldImagePath = path.join(finalUploadFolder, product.Image);
                fs.unlink(oldImagePath, (err) => {
                    if (err) {
                        console.error('Failed to delete previous image:', err);
                    } else {
                        console.log('Previous image deleted successfully.');
                    }
                });
                updateData.Image = req.file.filename;
            }

            const updatedProduct = await ProductDetails.findByIdAndUpdate(
                id,
                { $set: updateData },
                { new: true, runValidators: true }
            );
            if (req.file) {
                moveFileToFinalDestination(req.file.path, (err) => {
                    if (err) {
                        console.error('Failed to move image to final destination:', err);
                        return res.status(500).json({ status: false, error: "Server error: failed to update the image. Please try again." });
                    }
                    
                });
            } 
            else {
                res.status(200).json({
                    status: true,
                    msg: "Great! The product has been updated successfully.",
                    data: {
                        newProducts: [
                            {
                                id: updatedProduct._id,
                                name: updatedProduct.Name,
                                description: updatedProduct.desc,
                                assignDate: updatedProduct.AssignDate,
                                assignTo: updatedProduct.AssignTo,
                                submissionDate: updatedProduct.SubmisionDate,
                                imageUrl: updatedProduct.Image
                            }
                        ]
                    }
                });
            }
        } catch (error) {
            console.error('Error while updating product:', error);
            res.status(500).json({ status: false, error: "Oops! We encountered an error while updating the product. Please try again shortly.",data:[]});
        }
    });
};



// Get all products
exports.getProducts = async (req, res, next) => {
    try {
        const { limit, page, dbName, dbData } = req.query;
        let filter = {};

        if (dbName && dbData) {
            filter[dbName] = dbData;
        }

        const options = {
            limit: parseInt(limit, 10) || 10, 
            page: parseInt(page, 10) || 1 
        };

        const result = await ProductDetails.paginate(filter, options);

        if (result.docs.length > 0) {
            return res.status(200).json({
                status: true,
                msg: "Here are your assets:",
                totalItems: result.totalDocs,
                currentPage: result.page,
                totalPages: result.totalPages,
                data: {
                    products: result.docs,
                }
            });
        } else {
            return res.status(404).json({
                status: false,
                message: "Sorry, we couldn't find the product you're looking for.",
                data: []
            });
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: []
        });
    }
};


// Delete a product by ID
exports.deleteProduct = async (req, res, next) => {
    const { id } = req.params;
    try {
        const deletedProduct = await ProductDetails.findByIdAndDelete(id);
        if (!deletedProduct) {
            return res.status(404).json({ status: false, message:  "Sorry, we couldn't find the product you're looking for.",data:[] });
        }

        return res.status(200).json({ status : true, message: "Product has been successfully deleted!", data:[{product: deletedProduct }]});
    } catch (error) {
        next((error));
    }
};

// Bulk delete products by multiple id
exports.deleteMultipleProducts = async (req, res, next) => {
    const { ids } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
        return res.status(400).json({ 
            status: false, 
            error: 'Please provide an array of IDs to delete.', 
            data: [] 
        });
    }

    try {
        const productsToDelete = await ProductDetails.find({ _id: { $in: ids } });
        if (productsToDelete.length === 0) {
            return res.status(404).json({
                status: false,
                error: "No products found for the provided IDs.",
                data: []
            });
        }
        const result = await ProductDetails.deleteMany({ _id: { $in: ids } })
        res.status(200).json({
            status: true,
            message: "Your products have been successfully deleted.",
            data: [
                {
                    deletedProducts: productsToDelete.map(product => ({
                        id: product._id,
                        name: product.Name,
                        description: product.desc,
                        assignDate: product.AssignDate,
                        assignTo: product.AssignTo,
                        submissionDate: product.SubmisionDate,
                        imageUrl: product.Image
                    })),
                    deletedProductData: {
                        deletedCount: result.deletedCount
                    }
                }
            ]
        });

    } catch (error) {
        next(error);
    }
};






exports.aboutDb = async (req, res, next) => {
    try {
        const results = await ProductDetails.aggregate([
            {
                $facet:{
                    assignedProducts: [
                        { $match: { AssignTo: { $ne: null } } },
                        { $count: "count" }                  
                    ],
                    nonAssignedProducts: [
                        { $match: { AssignTo: null } },        
                        { $count: "count" }                  // Count non-assigned products
                    ],
                    totalProducts: [
                        { $count: "count" }             
                    ]
                }
            }
        ]);

        // Extract the counts from the results
        const assignedProducts = results[0].assignedProducts[0]?.count || 0;
        const nonAssignedProducts = results[0].nonAssignedProducts[0]?.count || 0;
        const totalProducts = results[0].totalProducts[0]?.count || 0;

        // Send the response with the counts
            res.status(200).json({
                success: true,
                msg:"Here are the details of your assets. Take a look!",
                data:{
                    assignedProducts: assignedProducts,
                    nonAssignedProducts: nonAssignedProducts,
                    totalProducts: totalProducts
                }
            });
    } catch (error) {
        next(error);
    }
};

const arr = [
    {
      "Name": "Laptop",
      "desc": "Developing",
      "AssignDate": "2024-11-01T15:00:00Z", 
      "AssignTo": 99000, 
      "SubmisionDate": "2025-04-10T17:30:00Z"
    },
  ];
  
exports.bulkInsert = async (req, res, next) => {
    let { batchSize, chunks } = req.query;
    batchSize = parseInt(batchSize);
    chunks = parseInt(chunks);

    try {
        let totalDataInserted = 0;
        for (let i = 0; i < batchSize; i++) {
            const data = [];
            for (let j = 0; j < chunks; j++) {
                data.push({
                    Name: `Laptop${i}-${j}`,
                    desc: 'Developing',
                    AssignDate: '2024-11-01T15:00:00Z',
                    AssignTo: 99000 + i,
                    SubmisionDate: "2025-04-10T17:30:00.000Z",
                });
            }
            await ProductDetails.insertMany(data);
            totalDataInserted += data.length;
        }

        res.status(200).json({
            status: true,
            msg: "Bulk data created successfully! All items have been added.",
            data:[
                {
                    totalDataInserted : totalDataInserted 
                }
            ]
           
        });
    } catch (error) {
        next(error); 
    }
};


