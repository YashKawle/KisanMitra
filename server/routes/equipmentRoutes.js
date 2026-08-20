const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const {
    getAllEquipment,
    getMyEquipment,
    createEquipment,
    updateEquipment,
    deleteEquipment
} = require("../controllers/equipmentController");

// Public: equipment rental browsing
router.get("/equipment", getAllEquipment);

// Authenticated: manage my own equipment listings
router.get("/equipment/mine", authMiddleware, getMyEquipment);
router.post("/equipment", authMiddleware, createEquipment);
router.put("/equipment/:id", authMiddleware, updateEquipment);
router.delete("/equipment/:id", authMiddleware, deleteEquipment);

module.exports = router;
