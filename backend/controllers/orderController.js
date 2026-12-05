// controllers/orderController.js
const asyncHandler = require('express-async-handler');
const Order = require('../models/orderModel');
const Product = require('../models/productModel');

const round2 = (n) => Math.round(n * 100) / 100;

// Prices are always recalculated on the server, so a user cannot change them in the browser.
const calcPrices = (items) => {
  const itemsPrice = round2(items.reduce((sum, item) => sum + item.price * item.qty, 0));
  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const taxPrice = round2(0.1 * itemsPrice);
  const totalPrice = round2(itemsPrice + shippingPrice + taxPrice);
  return { itemsPrice, shippingPrice, taxPrice, totalPrice };
};

// @desc    Create a new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod } = req.body;

  if (!Array.isArray(orderItems) || orderItems.length === 0) {
    res.status(400);
    throw new Error('Your cart is empty');
  }

  // Look up every product in the database to get the real price and stock
  const products = await Product.find({ _id: { $in: orderItems.map((i) => i.product) } });

  const items = orderItems.map((item) => {
    const product = products.find((p) => p._id.toString() === String(item.product));
    if (!product) {
      res.status(404);
      throw new Error(`Product not found: ${item.name || item.product}`);
    }
    const qty = Math.max(1, Number(item.qty) || 1);
    if (qty > product.countInStock) {
      res.status(400);
      throw new Error(`Only ${product.countInStock} left in stock for ${product.name}`);
    }
    return { name: product.name, qty, image: product.image, price: product.price, product: product._id };
  });

  const order = new Order({
    user: req.user._id,
    orderItems: items,
    shippingAddress,
    paymentMethod,
    ...calcPrices(items),
  });

  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
});

// @desc    Get an order by ID (owner or admin only)
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  if (order.user._id.toString() !== req.user._id.toString() && !req.user.isAdmin) {
    res.status(403);
    throw new Error('You can only view your own orders');
  }
  res.json(order);
});

// @desc    Mark an order as paid (PayPal sandbox result or demo payment)
// @route   PUT /api/orders/:id/pay
// @access  Private
const updateOrderToPaid = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  if (order.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('You can only pay for your own orders');
  }
  if (order.isPaid) {
    res.status(400);
    throw new Error('This order is already paid');
  }

  order.isPaid = true;
  order.paidAt = Date.now();
  order.paymentResult = {
    id: req.body.id || `DEMO-${Date.now()}`,
    status: req.body.status || 'COMPLETED',
    update_time: req.body.update_time || new Date().toISOString(),
    email_address: req.body.payer?.email_address || req.user.email,
  };

  // Reduce stock now that the order is paid
  await Promise.all(
    order.orderItems.map((item) =>
      Product.updateOne({ _id: item.product }, { $inc: { countInStock: -item.qty } })
    )
  );

  const updatedOrder = await order.save();
  res.json(updatedOrder);
});

// @desc    Mark an order as delivered
// @route   PUT /api/orders/:id/deliver
// @access  Private/Admin
const updateOrderToDelivered = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  order.isDelivered = true;
  order.deliveredAt = Date.now();
  const updatedOrder = await order.save();
  res.json(updatedOrder);
});

// @desc    Get the logged-in user's orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({}).populate('user', 'id name').sort({ createdAt: -1 });
  res.json(orders);
});

module.exports = {
  addOrderItems,
  getOrderById,
  updateOrderToPaid,
  updateOrderToDelivered,
  getMyOrders,
  getOrders,
};
