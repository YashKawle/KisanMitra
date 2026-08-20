const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const {
    getAllListings,
    getMyListings,
    createListing,
    updateListing,
    deleteListing
} = require("../controllers/listingController");

// Public: marketplace browsing
router.get("/listings", getAllListings);

// Authenticated: manage my own produce listings
router.get("/listings/mine", authMiddleware, getMyListings);
router.post("/listings", authMiddleware, createListing);
router.put("/listings/:id", authMiddleware, updateListing);
router.delete("/listings/:id", authMiddleware, deleteListing);

module.exports = router;
