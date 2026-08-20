const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    buyer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    listingModel: { type: String, enum: ["PaddyListing", "Equipment"], required: true },
    listingId: { type: mongoose.Schema.Types.ObjectId, required: true },
    listingTitle: { type: String, default: "" },

    type: { type: String, enum: ["buy", "rent", "sell"], required: true },
    quantity: { type: Number, default: 1 },
    amount: { type: Number, default: 0 },

    contactNumber: { type: String, default: "" },
    status: { type: String, enum: ["pending", "confirmed", "completed", "cancelled"], default: "pending" }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
