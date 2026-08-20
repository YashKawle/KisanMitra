const mongoose = require("mongoose");

const equipmentSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    type: { type: String, default: "Machinery" },
    description: { type: String, default: "" },
    ratePerDay: { type: Number, required: true },
    location: { type: String, default: "" },
    images: { type: [String], default: [] },

    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    ownerName: { type: String, default: "" },
    contactNumber: { type: String, default: "" },

    availability: { type: String, enum: ["available", "booked", "unavailable"], default: "available" },
    status: { type: String, enum: ["active", "inactive"], default: "active" }
}, { timestamps: true });

module.exports = mongoose.model("Equipment", equipmentSchema);
