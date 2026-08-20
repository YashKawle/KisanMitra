const mongoose = require("mongoose");

const paddyListingSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    cropType: { type: String, default: "Paddy" },
    description: { type: String, default: "" },
    quantity: { type: Number, required: true },
    unit: { type: String, default: "quintal" },
    pricePerUnit: { type: Number, required: true },
    location: { type: String, default: "" },
    images: { type: [String], default: [] },

    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    sellerName: { type: String, default: "" },
    contactNumber: { type: String, default: "" },

    status: { type: String, enum: ["active", "sold", "inactive"], default: "active" }
}, { timestamps: true });

module.exports = mongoose.model("PaddyListing", paddyListingSchema);
