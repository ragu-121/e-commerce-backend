const jwt = require("jsonwebtoken");

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // NO callback
    req.user = decoded;
    
    next();
  } catch (err) {
    console.error("JWT error:", err.message);
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};


module.exports = authenticate;
