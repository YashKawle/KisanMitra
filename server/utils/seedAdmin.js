// Ensures a default admin account exists so there is always a way to
// log in to the Admin Dashboard on a fresh database.
const bcrypt = require("bcrypt");
const User = require("../models/User");

const DEFAULT_ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@kisanmitra.in";
const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Admin@123";

const seedAdmin = async () => {
    try {
        const existingAdmin = await User.findOne({ role: "admin" });
        if (existingAdmin) return;

        const hashedPassword = await bcrypt.hash(DEFAULT_ADMIN_PASSWORD, 10);
        await User.create({
            name: "KisanMitra Admin",
            email: DEFAULT_ADMIN_EMAIL,
            password: hashedPassword,
            role: "admin",
            phone: "",
            location: "Head Office"
        });

        console.log("=================================");
        console.log("Default admin account created:");
        console.log("Email   :", DEFAULT_ADMIN_EMAIL);
        console.log("Password:", DEFAULT_ADMIN_PASSWORD);
        console.log("Please change this password after first login.");
        console.log("=================================");
    } catch (error) {
        console.log("Admin seeding skipped/failed:", error.message);
    }
};

module.exports = seedAdmin;
