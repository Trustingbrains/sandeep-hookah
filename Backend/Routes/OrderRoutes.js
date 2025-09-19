const express = require('express');
const router = express.Router();
const { createOrder, getOrders, cancelOrder,  findallAdmin } = require('../Controllar/OrderControllar');

// Place new order
router.post('/order/create', createOrder);

// Get all orders of a user
router.get('/order/:user_id', getOrders);

// Cancel an order (by ID)
router.delete('/order/:order_id', cancelOrder);


// get all order 
router.get('/order/get', findallAdmin);

module.exports = router;
