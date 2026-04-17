const jwt = require("jsonwebtoken");

function authMiddleware(requiredRoles = []) {
  return (req, res, next) => {
    const header = req.headers.authorization;
    if (!header) {
      return res.status(401).json({ message: "Missing Authorization header" });
    }

    const token = header.replace("Bearer ", "");
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET || "secret123");
      req.user = payload;

      if (requiredRoles.length && !requiredRoles.includes(payload.role)) {
        return res.status(403).json({ message: "Forbidden - insufficient role" });
      }

      next();
    } catch (err) {
      return res.status(401).json({ message: "Invalid token", error: err.message });
    }
  };
}

module.exports = authMiddleware;
