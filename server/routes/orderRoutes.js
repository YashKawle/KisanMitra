const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { createOrder, getMyOrders, updateOrderStatus } = require("../controllers/orderController");

router.use(authMiddleware);

router.post("/orders", createOrder);
router.get("/orders/mine", getMyOrders);
router.put("/orders/:id", updateOrderStatus);

module.exports = router;
