const db = require("../config/db");

exports.addToCart = async (req, res) => {
  const { productId, quantity } = req.body;

  await db.query(
    "INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)",
    [req.user.id, productId, quantity]
  );

  res.json({ message: "Item added to cart" });
};

exports.getCart = async (req, res) => {
  const [cart] = await db.query(
    "SELECT * FROM cart WHERE user_id = ?",
    [req.user.id]
  );

  console.log("carts :",cart);

  // const [productDetails] = await db.query("SELECT * FROM products WHERE id = ")

  res.json(cart);
};
