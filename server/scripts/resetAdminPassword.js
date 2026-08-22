const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../../.env") });

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("../models/User");

const adminEmail = (process.env.ADMIN_EMAIL || "admin@kisanmitra.in").toLowerCase();
const adminPassword = process.env.ADMIN_PASSWORD || "Admin@123";

const resetAdminPassword = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is not configured");
        }

        await mongoose.connect(process.env.MONGO_URI);

        const admins = await User.find({ email: adminEmail, role: "admin" })
            .select("_id password")
            .limit(2);

        if (admins.length === 0) {
            throw new Error("Configured admin account was not found");
        }

        if (admins.length !== 1) {
            throw new Error("Multiple matching admin accounts were found");
        }

        const hashedPassword = await bcrypt.hash(adminPassword, 10);
        const result = await User.updateOne(
            { _id: admins[0]._id, email: adminEmail, role: "admin" },
            { $set: { password: hashedPassword } }
        );

        if (result.modifiedCount !== 1) {
            throw new Error("Admin password was not updated");
        }

        const updatedAdmin = await User.findOne({
            _id: admins[0]._id,
            email: adminEmail,
            role: "admin"
        }).select("password");

        const passwordMatches = await bcrypt.compare(
            adminPassword,
            updatedAdmin.password
        );

        if (!passwordMatches) {
            throw new Error("Password verification failed after reset");
        }

        console.log("Admin password reset and verified successfully.");
    } catch (error) {
        console.error(`Admin password reset failed: ${error.message}`);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

resetAdminPassword();
