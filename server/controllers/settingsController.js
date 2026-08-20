const SiteSettings = require("../models/SiteSettings");

// PUBLIC: the homepage and other public pages read this to render
// admin-editable copy (hero text, mission/vision, contact info, etc.)
const getSettings = async (req, res) => {
    try {
        let settings = await SiteSettings.findOne({ key: "site" });
        if (!settings) {
            settings = await SiteSettings.create({ key: "site" });
        }
        res.status(200).json({ settings });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getSettings };
