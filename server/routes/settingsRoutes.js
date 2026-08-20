const express = require("express");
const router = express.Router();
const { getSettings } = require("../controllers/settingsController");

// Public endpoint used by the homepage / about page to render
// admin-editable content
router.get("/settings", getSettings);

module.exports = router;
