const Cart = require("../models/Cart");
const Product = require("../models/Product");

const getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.userdata.id })
    .populate("products.product");
  
  if (!cart) {
    return res.status(200).json({ message: "Cart not found", cart: [] });
  }
  
  res.status(200).json({ cart });
};

const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId) {
      return res.status(400).json({ error: 'productId is required' });
    }

    const qty = Number(quantity ?? 1);

    if (Number.isNaN(qty) || qty < 1) {
      return res.status(400).json({ error: 'Quantity must be a positive number' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // First try to increment quantity if product already exists for the user
    const incrementedCart = await Cart.findOneAndUpdate(
      { user: req.userdata.id, "products.product": productId },
      { $inc: { "products.$.quantity": qty } },
      { new: true }
    );

    let updatedCart = incrementedCart;

    // If product not found in cart, push a new entry (create cart if missing)
    if (!incrementedCart) {
      updatedCart = await Cart.findOneAndUpdate(
        { user: req.userdata.id },
        { $push: { products: { product: productId, quantity: qty } } },
        { new: true, upsert: true, setDefaultsOnInsert: true }
      );
    }

    await updatedCart.populate('products.product');

    res.status(incrementedCart ? 200 : 201).json({
      message: incrementedCart ? 'Product added to cart' : 'Cart created',
      cart: updatedCart,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

module.exports = { getCart, addToCart };