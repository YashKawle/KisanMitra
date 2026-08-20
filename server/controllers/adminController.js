// Full admin control center: manage users, marketplace listings,
// equipment listings, orders, and site-wide content/settings.
const bcrypt = require("bcrypt");
const User = require("../models/User");
const PaddyListing = require("../models/PaddyListing");
const Equipment = require("../models/Equipment");
const Order = require("../models/Order");
const SiteSettings = require("../models/SiteSettings");

// ================== DASHBOARD STATS ==================
const getStats = async (req, res) => {
    try {
        const [totalUsers, farmers, traders, millers, plainUsers, totalListings, totalEquipment, totalOrders] = await Promise.all([
            User.countDocuments(),
            User.countDocuments({ role: "farmer" }),
            User.countDocuments({ role: "trader" }),
            User.countDocuments({ role: "miller" }),
            User.countDocuments({ role: "user" }),
            PaddyListing.countDocuments(),
            Equipment.countDocuments(),
            Order.countDocuments()
        ]);

        res.status(200).json({
            stats: {
                totalUsers,
                farmers,
                traders,
                millers,
                plainUsers,
                totalListings,
                totalEquipment,
                totalOrders
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ================== USER MANAGEMENT ==================
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password").sort({ createdAt: -1 });
        res.status(200).json({ users });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createUser = async (req, res) => {
    try {
        const { name, email, password, role, phone, location } = req.body;
        if (!name || !email || !password || !role) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name, email, password: hashedPassword, role,
            phone: phone || "", location: location || ""
        });

        res.status(201).json({ message: "User created successfully", user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateUser = async (req, res) => {
    try {
        const { name, email, role, phone, location, address, isActive, password } = req.body;
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (name !== undefined) user.name = name;
        if (email !== undefined) user.email = email;
        if (role !== undefined) user.role = role;
        if (phone !== undefined) user.phone = phone;
        if (location !== undefined) user.location = location;
        if (address !== undefined) user.address = address;
        if (isActive !== undefined) user.isActive = isActive;
        if (password) user.password = await bcrypt.hash(password, 10);

        await user.save();
        res.status(200).json({ message: "User updated successfully", user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        if (user._id.toString() === req.user.id) {
            return res.status(400).json({ message: "You cannot delete your own admin account" });
        }

        await user.deleteOne();
        // Clean up content owned by the removed user
        await Promise.all([
            PaddyListing.deleteMany({ seller: user._id }),
            Equipment.deleteMany({ owner: user._id })
        ]);

        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ================== LISTINGS MODERATION ==================
const getAllListingsAdmin = async (req, res) => {
    try {
        const listings = await PaddyListing.find().populate("seller", "name email phone").sort({ createdAt: -1 });
        res.status(200).json({ listings });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteListingAdmin = async (req, res) => {
    try {
        const listing = await PaddyListing.findById(req.params.id);
        if (!listing) return res.status(404).json({ message: "Listing not found" });
        await listing.deleteOne();
        res.status(200).json({ message: "Listing removed successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateListingAdmin = async (req, res) => {
    try {
        const listing = await PaddyListing.findById(req.params.id);
        if (!listing) return res.status(404).json({ message: "Listing not found" });

        const fields = ["title", "cropType", "description", "quantity", "unit", "pricePerUnit", "location", "contactNumber", "status"];
        fields.forEach((field) => {
            if (req.body[field] !== undefined) listing[field] = req.body[field];
        });

        await listing.save();
        res.status(200).json({ message: "Listing updated successfully", listing });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ================== EQUIPMENT MODERATION ==================
const getAllEquipmentAdmin = async (req, res) => {
    try {
        const equipment = await Equipment.find().populate("owner", "name email phone").sort({ createdAt: -1 });
        res.status(200).json({ equipment });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteEquipmentAdmin = async (req, res) => {
    try {
        const equipment = await Equipment.findById(req.params.id);
        if (!equipment) return res.status(404).json({ message: "Equipment not found" });
        await equipment.deleteOne();
        res.status(200).json({ message: "Equipment removed successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateEquipmentAdmin = async (req, res) => {
    try {
        const equipment = await Equipment.findById(req.params.id);
        if (!equipment) return res.status(404).json({ message: "Equipment not found" });

        const fields = ["name", "type", "description", "ratePerDay", "location", "contactNumber", "availability", "status"];
        fields.forEach((field) => {
            if (req.body[field] !== undefined) equipment[field] = req.body[field];
        });

        await equipment.save();
        res.status(200).json({ message: "Equipment updated successfully", equipment });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ================== ORDERS OVERSIGHT ==================
const getAllOrdersAdmin = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("buyer", "name email phone")
            .populate("seller", "name email phone")
            .sort({ createdAt: -1 });
        res.status(200).json({ orders });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ================== SITE CONTENT / SETTINGS ==================
const getSettingsAdmin = async (req, res) => {
    try {
        let settings = await SiteSettings.findOne({ key: "site" });
        if (!settings) settings = await SiteSettings.create({ key: "site" });
        res.status(200).json({ settings });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateSettings = async (req, res) => {
    try {
        let settings = await SiteSettings.findOne({ key: "site" });
        if (!settings) settings = new SiteSettings({ key: "site" });

        const fields = [
            "heroEyebrow", "heroTitle", "heroSubtitle",
            "aboutTitle", "aboutSubtitle", "aboutDescription",
            "missionPoints", "visionPoints",
            "contactEmail", "contactPhone", "contactAddress",
            "featuresBannerImage"
        ];
        fields.forEach((field) => {
            if (req.body[field] !== undefined) settings[field] = req.body[field];
        });

        await settings.save();
        res.status(200).json({ message: "Site content updated successfully", settings });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getStats,
    getAllUsers,
    createUser,
    updateUser,
    deleteUser,
    getAllListingsAdmin,
    deleteListingAdmin,
    updateListingAdmin,
    getAllEquipmentAdmin,
    deleteEquipmentAdmin,
    updateEquipmentAdmin,
    getAllOrdersAdmin,
    getSettingsAdmin,
    updateSettings
};
