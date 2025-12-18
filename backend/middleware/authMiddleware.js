const asyncHandler = require('express-async-handler');
const jwt = require('jsonwebtoken');
const User = require('../models/userModal');

// ==========================
// AUTH MIDDLEWARE
// ==========================
const protect = asyncHandler(async (req, res, next) => {
  let token = null;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    try {
      // 1. Extract token
      token = req.headers.authorization.split(' ')[1];
      // 2. Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      // 3. Attach user to request
      const user = await User.findById(decoded.id).select('-password');

      if (!user) {
        return res.status(401).json({
          status: false,
          message: 'User not found'
        });
      }

      req.user = user;
      return next();

    } catch (error) {
      return res.status(401).json({
        status: false,
        message: 'Authentication failed. Invalid token.'
      });
    }
  }

  // If no token found
  return res.status(401).json({
    status: false,
    message: 'Not authorized. No token provided.'
  });

});

// ==========================
// ADMIN MIDDLEWARE
// ==========================
const admin = (req, res, next) => {
  if (req.user && req.user.isAdmin === true) {
    return next();
  }

  return res.status(403).json({
    status: false,
    message: 'Access denied. Admin only.'
  });
};

module.exports = { protect, admin };
