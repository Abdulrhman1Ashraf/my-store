const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {

    // Get token from headers
    const token = req.header("Authorization");

    // Check if token exists
    if (!token) {
      return res.status(401).json({
        message: "Access denied. No token provided.",
      });
    }

    // Verify token
    const verified = jwt.verify(token, "secretkey");

    // Save user info in request
    req.user = verified;

    next();

  } catch (err) {

    res.status(400).json({
      message: "Invalid token",
    });

  }
};

module.exports = authMiddleware;