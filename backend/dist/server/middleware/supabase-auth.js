import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET || "bd-ticketpro-secret-key-2024";
export function generateToken(user) {
    const options = {
        expiresIn: "7d",
        algorithm: "HS256",
    };
    return jwt.sign(user, JWT_SECRET, options);
}
export function verifyToken(token) {
    try {
        return jwt.verify(token, JWT_SECRET);
    }
    catch (error) {
        return null;
    }
}
// Authentication middleware
export function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.startsWith("Bearer ")
        ? authHeader.substring(7)
        : null;
    if (!token) {
        return res.status(401).json({
            error: "Unauthorized - No token provided",
        });
    }
    const payload = verifyToken(token);
    if (!payload) {
        return res.status(401).json({
            error: "Unauthorized - Invalid token",
        });
    }
    req.user = payload;
    next();
}
// Permission middleware
export function requirePermission(roles) {
    return (req, res, next) => {
        const user = req.user;
        if (!user) {
            return res.status(401).json({
                error: "Unauthorized",
            });
        }
        const allowedRoles = roles.split(",").map(r => r.trim());
        if (!allowedRoles.includes(user.role)) {
            return res.status(403).json({
                error: "Forbidden - Insufficient permissions",
            });
        }
        next();
    };
}
export function isAdmin(req, res, next) {
    const user = req.user;
    if (!user) {
        return res.status(401).json({ error: "Unauthorized" });
    }
    if (user.role !== "admin") {
        return res.status(403).json({ error: "Forbidden - Admin only" });
    }
    next();
}
//# sourceMappingURL=supabase-auth.js.map