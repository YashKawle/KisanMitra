const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;
    console.log("Authorization Header Present:", Boolean(authHeader));

    if (!authHeader) {
        return res.status(401).json({
            message: "Access Denied. No Token Provided."
        });
    }

    const token = authHeader.split(" ")[1];

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log("Token Verified:", true);

        req.user = decoded;

        next();

    } catch (error) {
        console.log("Token Verified:", false);

        return res.status(401).json({
            message: "Invalid Token"
        });
    }
};

module.exports = authMiddleware;