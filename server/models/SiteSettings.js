const mongoose = require("mongoose");

// Singleton collection that stores admin-editable site content
// so the admin dashboard can change homepage copy, banners, and
// contact details without touching code.
const siteSettingsSchema = new mongoose.Schema({
    key: { type: String, default: "site", unique: true },

    heroEyebrow: { type: String, default: "Trusted agri marketplace" },
    heroTitle: { type: String, default: "Connecting Farmers, Buyers, Agri services in one place." },
    heroSubtitle: { type: String, default: "KisanMitra helps farmers trade paddy, rent equipment, and connect with local buyers and millers with confidence." },

    aboutTitle: { type: String, default: "About us" },
    aboutSubtitle: { type: String, default: "A purpose-built platform for modern agriculture" },
    aboutDescription: {
        type: String,
        default: "KisanMitra brings farmers, traders, millers, and buyers into one trusted digital marketplace where sourcing, pricing, and transactions become more transparent and efficient."
    },
    missionPoints: {
        type: [String],
        default: [
            "Provide a secure platform for direct paddy trading.",
            "Eliminate unnecessary middlemen.",
            "Enable fair pricing and transparent transactions.",
            "Simplify equipment rental and warehouse management.",
            "Support digital transformation in the agriculture sector."
        ]
    },
    visionPoints: {
        type: [String],
        default: [
            "Empower farmers through digital technology.",
            "Create a transparent agricultural marketplace.",
            "Improve farmer income and livelihood.",
            "Connect farmers, traders, and rice millers on one platform.",
            "Promote sustainable and efficient agriculture."
        ]
    },

    contactEmail: { type: String, default: "support@kisanmitra.in" },
    contactPhone: { type: String, default: "+91 90000 00000" },
    contactAddress: { type: String, default: "Patna, Bihar, India" },

    featuresBannerImage: { type: String, default: "/images/farm-banner.jpg" },
}, { timestamps: true });

module.exports = mongoose.model("SiteSettings", siteSettingsSchema);
