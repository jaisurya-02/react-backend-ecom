const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userdata.id })
      .populate("products.product")
      .sort({ createdAt: -1 });
    
    if (!orders || orders.length === 0) {
      return res.status(200).json({ message: "No orders found", orders: [] });
    }
    
    res.status(200).json({ orders });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch orders", details: error.message });
  }
};

const getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;
    const order = await Order.findOne({ _id: orderId, user: req.userdata.id })
      .populate("products.product");
    
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    
    res.status(200).json({ order });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch order", details: error.message });
  }
};

const createOrder = async (req, res) => {
  try {
    const { shippingAddress, paymentMethod } = req.body;
    
    // Get user's cart
    const cart = await Cart.findOne({ user: req.userdata.id }).populate("products.product");
    
    if (!cart || cart.products.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }
    
    // Calculate total amount and prepare order products
    let totalAmount = 0;
    const orderProducts = cart.products.map(item => {
      const price = item.product.selling_price;
      totalAmount += price * item.quantity;
      return {
        product: item.product._id,
        quantity: item.quantity,
        price: price
      };
    });
    
    // Create order
    const newOrder = await Order.create({
      user: req.userdata.id,
      products: orderProducts,
      totalAmount,
      shippingAddress,
      paymentMethod,
      status: 'pending',
      paymentStatus: 'pending'
    });
    
    // Clear cart after order is created
    cart.products = [];
    await cart.save();
    
    res.status(201).json({ message: "Order created successfully", order: newOrder });
  } catch (error) {
    res.status(500).json({ error: "Failed to create order", details: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    
    const order = await Order.findOneAndUpdate(
      { _id: orderId, user: req.userdata.id },
      { status },
      { new: true }
    );
    
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    
    res.status(200).json({ message: "Order status updated", order });
  } catch (error) {
    res.status(500).json({ error: "Failed to update order", details: error.message });
  }
};

const cancelOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    
    const order = await Order.findOne({ _id: orderId, user: req.userdata.id });
    
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    
    if (order.status === 'shipped' || order.status === 'delivered') {
      return res.status(400).json({ error: "Cannot cancel shipped or delivered orders" });
    }
    
    order.status = 'cancelled';
    await order.save();
    
    res.status(200).json({ message: "Order cancelled successfully", order });
  } catch (error) {
    res.status(500).json({ error: "Failed to cancel order", details: error.message });
  }
};

module.exports = { 
  getOrders, 
  getOrderById, 
  createOrder, 
  updateOrderStatus, 
  cancelOrder 
};
