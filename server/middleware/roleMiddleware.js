// Usage: roleMiddleware("admin") or roleMiddleware("admin", "farmer")
const roleMiddleware = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: "Access Denied. No user context found." });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: "You do not have permission to perform this action." });
        }

        next();
    };
};

module.exports = roleMiddleware;
