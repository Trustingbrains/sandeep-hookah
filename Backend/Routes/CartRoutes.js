const express = require('express');
const router = express.Router();
const { create, findall, update, remove, clear } = require('../Controllar/CartControllar');

// Add to cart
router.post('/cart/add', create);

// Get cart by user
router.get('/cart/get/:user_id', findall);

// Update quantity
router.put('/cart/update/:user_id/:product_id', update);

// Remove specific product from cart
router.delete('/cart/remove/:user_id/:product_id', remove);

// Clear all cart items for a user
router.delete('/cart/clear/:user_id', clear);

module.exports = router;
