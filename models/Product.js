const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    imageURL:{
        type: String,
        required: true
    },
    selling_price: {
        type: Number,
        required: true  
    },
    original_price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true
    }
},
{ timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);