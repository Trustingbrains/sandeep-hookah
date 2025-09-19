const Order = require('../Model/OrderModel');

// ✅ Create new order
const createOrder = async (req, res) => {
  try {
    const { user_id, address, payment_method, items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "No items in order" });
    }

    const order = await Order.create({
      user_id,
      address,
      payment_method,
      items,   // 👈 JSON array save ho jayega
      status: "pending",
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });

  } catch (err) {
    console.error("Order create error:", err);
    return res.status(500).json({ error: "Failed to create order" });
  }
};

// ✅ Get all orders of a user
const getOrders = async (req, res) => {
  try {
    const { user_id } = req.params;
    const orders = await Order.findAll({ where: { user_id } });
    return res.json(orders);
  } catch (err) {
    console.error("Get orders error:", err);
    return res.status(500).json({ error: "Failed to fetch orders" });
  }
};


// get all order for admin
const findallAdmin = async (req, res) => {
  console.log("****************************************");
    try{
        const result = await Order.findAll();
        res.status(200).json(result);
        console.log("=======================================================================================");
    } catch (err) {
        res.status(500).json(err);
    }
};

// ✅ Cancel/Delete an order
const cancelOrder = async (req, res) => {
  try {
    const { order_id } = req.params;

    const order = await Order.findByPk(order_id);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    // Optional: agar sirf pending orders cancel karne dena ho
    // if (order.status !== "pending") {
    //   return res.status(400).json({ error: "Only pending orders can be cancelled" });
    // }

    await order.destroy();

    return res.json({ success: true, message: "Order cancelled successfully" });
  } catch (err) {
    console.error("Cancel order error:", err);
    return res.status(500).json({ error: "Failed to cancel order" });
  }
};

module.exports = { createOrder, getOrders, cancelOrder, findallAdmin };
