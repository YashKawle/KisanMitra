const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {

    console.log("===== AUTH MIDDLEWARE =====");

    const authHeader = req.headers.authorization;

    console.log("Authorization Header:", authHeader);

    if (!authHeader) {
        console.log("❌ No Authorization Header");
        return res.status(401).json({
            message: "Access Denied. No Token Provided."
        });
    }

    const token = authHeader.split(" ")[1];

    console.log("Extracted Token:", token);

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        console.log("✅ Decoded Token:", decoded);

        req.user = decoded;

        console.log("➡ Going to Controller");

        next();

    } catch (error) {

        console.log("❌ JWT Verify Error:", error.message);

        return res.status(401).json({
            message: "Invalid Token"
        });
    }
};

module.exports = authMiddleware;