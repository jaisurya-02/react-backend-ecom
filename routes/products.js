const express = require('express');
const Product = require('../models/Product');
const auth = require('../middleware/authMiddleware');
const router = express.Router();

router.get("/", async (req, res) => {
    try{
        const products = await Product.find();
        console.log('Fetching products:', products);
        res.json(products);
    }
    catch(error){
        console.error('Error fetching products:', error);
        res.status(404).json({error: 'Products Not Found'});
    }   
})

router.get("/:id", async (req, res) => {
    const {id} = req.params;
    try{
        const product = await Product.findById(id);
        if(!product){
            return  res.status(404).json({error: 'Product Not Found'});
        }
        return res.json(product);
    }catch(error){
        res.status(400).json({error: error.message});
    }
});

router.post("/", auth, async (req, res) => {
    try{
        const {name, imageURL, selling_price, original_price, category} = req.body; 
        const product = await Product.create({name, imageURL, selling_price, original_price, category});
        res.status(201).json({message: "Product Created Successfully", product});
    }catch(error){
        res.status(400).json({error: error.message});
    }   
});

module.exports = router;