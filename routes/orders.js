const express = require('express');
const auth = require('../middleware/authMiddleware');
const { 
  getOrders, 
  getOrderById, 
  createOrder, 
  updateOrderStatus, 
  cancelOrder 
} = require('../controller/orderController');
const router = express.Router();

router.get("/", auth, getOrders);
router.get("/:orderId", auth, getOrderById);
router.post("/", auth, createOrder);
router.patch("/:orderId/status", auth, updateOrderStatus);
router.patch("/:orderId/cancel", auth, cancelOrder);

module.exports = router;
