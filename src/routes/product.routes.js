const express = require("express");
const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");
const {
  getProducts,
  createProduct
} = require("../controllers/product.controller");
const upload = require("../middleware/upload.middleware");

const router = express.Router();

router.get("/", getProducts);
// router.post("/", authenticate, authorize("ADMIN"), createProduct);
router.post("/",upload.single("image"), createProduct);

module.exports = router;
