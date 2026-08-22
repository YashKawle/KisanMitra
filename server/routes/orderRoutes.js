const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { createOrder, getMyOrders, updateOrderStatus } = require("../controllers/orderController");

router.post("/orders", authMiddleware, createOrder);
router.get("/orders/mine", authMiddleware, getMyOrders);
router.put("/orders/:id", authMiddleware, updateOrderStatus);

module.exports = router;
