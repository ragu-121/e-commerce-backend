const db = require("../config/db");

exports.placeOrder = async (req, res) => {
  const [cartItems] = await db.query(
    "SELECT * FROM cart WHERE user_id = ?",
    [req.user.id]
  );

  if (!cartItems.length) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const [orderResult] = await db.query(
    "INSERT INTO orders (user_id, status) VALUES (?, 'PLACED')",
    [req.user.id]
  );

  for (let item of cartItems) {
    await db.query(
      "INSERT INTO order_items (order_id, product_id, quantity) VALUES (?, ?, ?)",
      [orderResult.insertId, item.product_id, item.quantity]
    );
  }

  await db.query("DELETE FROM cart WHERE user_id = ?", [req.user.id]);

  res.json({ message: "Order placed successfully" });
};

exports.getOrders = async (req, res) => {
  const [orders] = await db.query(
    "SELECT * FROM orders WHERE user_id = ?",
    [req.user.id]
  );

  res.json(orders);
};
