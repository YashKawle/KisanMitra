const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const admin = require("../controllers/adminController");

router.use(authMiddleware, roleMiddleware("admin"));

router.get("/stats", admin.getStats);

router.get("/users", admin.getAllUsers);
router.post("/users", admin.createUser);
router.put("/users/:id", admin.updateUser);
router.delete("/users/:id", admin.deleteUser);

router.get("/listings", admin.getAllListingsAdmin);
router.put("/listings/:id", admin.updateListingAdmin);
router.delete("/listings/:id", admin.deleteListingAdmin);

router.get("/equipment", admin.getAllEquipmentAdmin);
router.put("/equipment/:id", admin.updateEquipmentAdmin);
router.delete("/equipment/:id", admin.deleteEquipmentAdmin);

router.get("/orders", admin.getAllOrdersAdmin);

router.get("/settings", admin.getSettingsAdmin);
router.put("/settings", admin.updateSettings);

module.exports = router;
