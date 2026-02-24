const express = require("express");
const authenticate = require("../middleware/auth.middleware");
const { placeOrder, getOrders } = require("../controllers/order.controller");

const router = express.Router();

router.post("/", authenticate, placeOrder);
router.get("/", authenticate, getOrders);

module.exports = router;
