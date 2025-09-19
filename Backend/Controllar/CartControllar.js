const Cart = require('../Model/CartModel');
const Product = require('../Model/ProductModel');

// ✅ Add item to cart
const create = async (req, res) => {
  try {
    const { user_id, product_id, quintity } = req.body;

    let cartItem = await Cart.findOne({ where: { user_id, product_id } });

    if (cartItem) {
      // increase quantity if already exists
      cartItem.quintity += quintity;
      await cartItem.save();
    } else {
      cartItem = await Cart.create({ user_id, product_id, quintity });
    }

    const cart = await Cart.findAll({
      where: { user_id },
      include: [{ model: Product, as: 'product' }],
    });

    res.json(cart);
  } catch (err) {
    console.error("Cart create error:", err);
    res.status(500).json({ error: 'Failed to add to cart' });
  }
};

// ✅ Get all cart items of a user
const findall = async (req, res) => {
  try {
    const { user_id } = req.params;

    const cart = await Cart.findAll({
      where: { user_id },
      include: [{ model: Product, as: 'product' }],
    });

    res.json(cart);
  } catch (err) {
    console.error("Fetch cart error:", err);
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
};

// ✅ Update quantity
const update = async (req, res) => {
  try {
    const { user_id, product_id } = req.params;
    const { quintity } = req.body;

    let cartItem = await Cart.findOne({ where: { user_id, product_id } });

    if (!cartItem) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }

    cartItem.quintity = quintity; // overwrite with new value
    await cartItem.save();

    const cart = await Cart.findAll({
      where: { user_id },
      include: [{ model: Product, as: 'product' }],
    });

    res.json(cart);
  } catch (err) {
    console.error("Update cart error:", err);
    res.status(500).json({ error: 'Failed to update cart' });
  }
};

// ✅ Remove single product
const remove = async (req, res) => {
  try {
    const { user_id, product_id } = req.params;

    await Cart.destroy({ where: { user_id, product_id } });

    const cart = await Cart.findAll({
      where: { user_id },
      include: [{ model: Product, as: 'product' }],
    });

    res.json(cart);
  } catch (err) {
    console.error("Remove cart error:", err);
    res.status(500).json({ error: 'Failed to remove item' });
  }
};

// ✅ Clear entire cart
const clear = async (req, res) => {
  try {
    const { user_id } = req.params;

    await Cart.destroy({ where: { user_id } });

    res.json([]); // empty cart
  } catch (err) {
    console.error("Clear cart error:", err);
    res.status(500).json({ error: 'Failed to clear cart' });
  }
};

module.exports = { create, findall, update, remove, clear };
