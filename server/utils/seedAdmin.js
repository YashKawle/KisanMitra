// Ensures a default admin account exists so there is always a way to
// log in to the Admin Dashboard on a fresh database.
const bcrypt = require("bcrypt");
const User = require("../models/User");

const seedAdmin = async () => {
    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
        console.log("Admin configuration missing: ADMIN_EMAIL or ADMIN_PASSWORD");
        return;
    }

    try {
        const admins = await User.find({ email: adminEmail, role: "admin" });

        if (admins.length > 1) {
            console.log("Multiple matching admin accounts found. Automatic repair stopped.");
            return;
        }

        if (admins.length === 0) {
            const hashedPassword = await bcrypt.hash(adminPassword, 10);
            const createdAdmin = await User.create({
                name: "KisanMitra Admin",
                email: adminEmail,
                password: hashedPassword,
                role: "admin",
                phone: "",
                location: "Head Office"
            });

            const verified = await bcrypt.compare(adminPassword, createdAdmin.password);
            if (verified) {
                console.log("Admin account created successfully.");
            } else {
                console.log("Admin account creation verification failed.");
            }
            return;
        }

        const existingAdmin = admins[0];
        const passwordMatches = await bcrypt.compare(adminPassword, existingAdmin.password);

        if (passwordMatches) {
            console.log("Admin account already configured.");
            return;
        }

        existingAdmin.password = await bcrypt.hash(adminPassword, 10);
        await existingAdmin.save();

        const verified = await bcrypt.compare(adminPassword, existingAdmin.password);
        if (verified) {
            console.log("Admin password repaired successfully.");
        } else {
            console.log("Admin password repair verification failed.");
        }
    } catch (error) {
        console.log("Admin initialization failed.");
    }
};

module.exports = seedAdmin;
