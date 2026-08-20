// Handles marketplace produce (paddy/crop) listings.
// Any authenticated role (farmer, trader, miller, user) can create a
// listing from their own dashboard; it then becomes publicly visible
// on the Marketplace page for every visitor, along with the seller's
// contact number.
const PaddyListing = require("../models/PaddyListing");
const User = require("../models/User");

// PUBLIC: anyone visiting the marketplace sees all active listings
const getAllListings = async (req, res) => {
    try {
        const { search, location } = req.query;
        const filter = { status: "active" };

        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { cropType: { $regex: search, $options: "i" } }
            ];
        }
        if (location) {
            filter.location = { $regex: location, $options: "i" };
        }

        const listings = await PaddyListing.find(filter).sort({ createdAt: -1 });
        res.status(200).json({ listings });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// AUTH: listings created by the logged-in user
const getMyListings = async (req, res) => {
    try {
        const listings = await PaddyListing.find({ seller: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json({ listings });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createListing = async (req, res) => {
    try {
        const { title, cropType, description, quantity, unit, pricePerUnit, location, images, contactNumber } = req.body;

        if (!title || !quantity || !pricePerUnit) {
            return res.status(400).json({ message: "Title, quantity and price are required" });
        }

        const seller = await User.findById(req.user.id);

        const listing = await PaddyListing.create({
            title,
            cropType: cropType || "Paddy",
            description: description || "",
            quantity,
            unit: unit || "quintal",
            pricePerUnit,
            location: location || seller?.location || "",
            images: images && images.length ? images : [],
            seller: req.user.id,
            sellerName: seller?.name || "",
            contactNumber: contactNumber || seller?.phone || ""
        });

        res.status(201).json({ message: "Listing created successfully", listing });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateListing = async (req, res) => {
    try {
        const listing = await PaddyListing.findById(req.params.id);
        if (!listing) {
            return res.status(404).json({ message: "Listing not found" });
        }

        const isOwner = listing.seller.toString() === req.user.id;
        const isAdmin = req.user.role === "admin";
        if (!isOwner && !isAdmin) {
            return res.status(403).json({ message: "You cannot edit this listing" });
        }

        const fields = ["title", "cropType", "description", "quantity", "unit", "pricePerUnit", "location", "images", "contactNumber", "status"];
        fields.forEach((field) => {
            if (req.body[field] !== undefined) listing[field] = req.body[field];
        });

        await listing.save();
        res.status(200).json({ message: "Listing updated successfully", listing });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteListing = async (req, res) => {
    try {
        const listing = await PaddyListing.findById(req.params.id);
        if (!listing) {
            return res.status(404).json({ message: "Listing not found" });
        }

        const isOwner = listing.seller.toString() === req.user.id;
        const isAdmin = req.user.role === "admin";
        if (!isOwner && !isAdmin) {
            return res.status(403).json({ message: "You cannot delete this listing" });
        }

        await listing.deleteOne();
        res.status(200).json({ message: "Listing deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllListings,
    getMyListings,
    createListing,
    updateListing,
    deleteListing
};
