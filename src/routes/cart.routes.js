const express = require("express");
const authenticate = require("../middleware/auth.middleware");
const { addToCart, getCart } = require("../controllers/cart.controller");

const router = express.Router();

router.post("/add", authenticate, addToCart);
// router.post("/add", addToCart);
router.get("/", authenticate, getCart);
// router.get("/", getCart);

module.exports = router;
