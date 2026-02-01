const express = require("express");
const {
  addOrderItems,
  getMyOrders,
  getOrders,
  markDelivered,
} = require("../controllers/orderController");

const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, addOrderItems);
router.get("/myorders", protect, getMyOrders);
router.get("/", protect, admin, getOrders);
router.put("/:id/deliver", protect, admin, markDelivered);

module.exports = router;
