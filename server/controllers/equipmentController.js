// Handles equipment rental listings (tractors, harvesters, pumps, etc.)
// Any authenticated role can list their equipment for rent; listings
// are publicly visible on the Equipment Rental page with contact info.
const Equipment = require("../models/Equipment");
const User = require("../models/User");

const getAllEquipment = async (req, res) => {
    try {
        const { search, location } = req.query;
        const filter = { status: "active" };

        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: "i" } },
                { type: { $regex: search, $options: "i" } }
            ];
        }
        if (location) {
            filter.location = { $regex: location, $options: "i" };
        }

        const equipment = await Equipment.find(filter).sort({ createdAt: -1 });
        res.status(200).json({ equipment });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getMyEquipment = async (req, res) => {
    try {
        const equipment = await Equipment.find({ owner: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json({ equipment });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createEquipment = async (req, res) => {
    try {
        const { name, type, description, ratePerDay, location, images, contactNumber, availability } = req.body;

        if (!name || !ratePerDay) {
            return res.status(400).json({ message: "Name and daily rate are required" });
        }

        const owner = await User.findById(req.user.id);

        const equipment = await Equipment.create({
            name,
            type: type || "Machinery",
            description: description || "",
            ratePerDay,
            location: location || owner?.location || "",
            images: images && images.length ? images : [],
            owner: req.user.id,
            ownerName: owner?.name || "",
            contactNumber: contactNumber || owner?.phone || "",
            availability: availability || "available"
        });

        res.status(201).json({ message: "Equipment listed successfully", equipment });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateEquipment = async (req, res) => {
    try {
        const equipment = await Equipment.findById(req.params.id);
        if (!equipment) {
            return res.status(404).json({ message: "Equipment not found" });
        }

        const isOwner = equipment.owner.toString() === req.user.id;
        const isAdmin = req.user.role === "admin";
        if (!isOwner && !isAdmin) {
            return res.status(403).json({ message: "You cannot edit this listing" });
        }

        const fields = ["name", "type", "description", "ratePerDay", "location", "images", "contactNumber", "availability", "status"];
        fields.forEach((field) => {
            if (req.body[field] !== undefined) equipment[field] = req.body[field];
        });

        await equipment.save();
        res.status(200).json({ message: "Equipment updated successfully", equipment });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteEquipment = async (req, res) => {
    try {
        const equipment = await Equipment.findById(req.params.id);
        if (!equipment) {
            return res.status(404).json({ message: "Equipment not found" });
        }

        const isOwner = equipment.owner.toString() === req.user.id;
        const isAdmin = req.user.role === "admin";
        if (!isOwner && !isAdmin) {
            return res.status(403).json({ message: "You cannot delete this listing" });
        }

        await equipment.deleteOne();
        res.status(200).json({ message: "Equipment removed successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllEquipment,
    getMyEquipment,
    createEquipment,
    updateEquipment,
    deleteEquipment
};
