const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');
const { Schema } = mongoose;

const productSchema = new Schema({
    Name: {
        type: String,
        required: true,
        maxlength: 200,
        trim: true  
    },
    desc: {
        type: String,
        required: true,
        trim: true  
    },
    AssignDate: {
        type: String,  
        required: true,
        default: null
    },
    AssignTo: {
        type: Number,
        default: null 
    },
    SubmisionDate: {
        type: String,
        required: true  
    },
    Image:{
        type: String, 
    },
}, {
    timestamps: {
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    }
});

productSchema.plugin(mongoosePaginate);

module.exports = mongoose.model('ProductDetails', productSchema);
