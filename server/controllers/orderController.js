// Records buy / rent / sell transactions between users so every role
// (especially the plain "user" role) can see a transaction history.
const Order = require("../models/Order");
const PaddyListing = require("../models/PaddyListing");
const Equipment = require("../models/Equipment");

const createOrder = async (req, res) => {
    try {
        const { listingModel, listingId, type, quantity } = req.body;

        if (!listingModel || !listingId || !type) {
            return res.status(400).json({ message: "listingModel, listingId and type are required" });
        }

        const Model = listingModel === "Equipment" ? Equipment : PaddyListing;
        const listing = await Model.findById(listingId);
        if (!listing) {
            return res.status(404).json({ message: "Listing not found" });
        }

        const sellerId = listingModel === "Equipment" ? listing.owner : listing.seller;
        if (sellerId.toString() === req.user.id) {
            return res.status(400).json({ message: "You cannot buy/rent your own listing" });
        }

        const qty = quantity && quantity > 0 ? quantity : 1;
        const unitPrice = listingModel === "Equipment" ? listing.ratePerDay : listing.pricePerUnit;

        const order = await Order.create({
            buyer: req.user.id,
            seller: sellerId,
            listingModel,
            listingId,
            listingTitle: listing.title || listing.name,
            type,
            quantity: qty,
            amount: unitPrice * qty,
            contactNumber: listing.contactNumber,
            status: "pending"
        });

        res.status(201).json({ message: "Order placed successfully", order });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Returns every order where the logged-in user is either the buyer or the seller
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            $or: [{ buyer: req.user.id }, { seller: req.user.id }]
        })
            .populate("buyer", "name email phone")
            .populate("seller", "name email phone")
            .sort({ createdAt: -1 });

        res.status(200).json({ orders });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        const isParty = [order.buyer.toString(), order.seller.toString()].includes(req.user.id);
        const isAdmin = req.user.role === "admin";
        if (!isParty && !isAdmin) {
            return res.status(403).json({ message: "You cannot update this order" });
        }

        order.status = status;
        await order.save();

        res.status(200).json({ message: "Order updated successfully", order });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createOrder, getMyOrders, updateOrderStatus };
