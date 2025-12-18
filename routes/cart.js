const express = require('express');
const auth = require('../middleware/authMiddleware');
const { getCart, addToCart } = require('../controller/cartController');
const router = express.Router();

router.get("/", auth, getCart)
router.post("/", auth, addToCart);

module.exports = router;
