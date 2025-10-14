const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');

// Load users data
const loadUsers = () => {
  try {
    const data = fs.readFileSync(path.join(__dirname, '../data/books.json'), 'utf8');
    return JSON.parse(data).users || {};
  } catch (error) {
    console.error('Error loading users:', error);
    return {};
  }
};

// JWT Authentication Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access token required'
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({
        success: false,
        message: 'Invalid or expired token'
      });
    }

    // Verify user still exists
    const users = loadUsers();
    if (!users[user.username]) {
      return res.status(403).json({
        success: false,
        message: 'User no longer exists'
      });
    }

    req.user = user;
    next();
  });
};

// Optional authentication middleware (for endpoints that work with or without auth)
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token) {
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
      if (!err) {
        const users = loadUsers();
        if (users[user.username]) {
          req.user = user;
        }
      }
    });
  }
  next();
};

// Rate limiting middleware
const rateLimit = require('express-rate-limit');

const createRateLimit = (windowMs, max, message) => {
  return rateLimit({
    windowMs,
    max,
    message: {
      success: false,
      message
    },
    standardHeaders: true,
    legacyHeaders: false,
  });
};

// Different rate limits for different endpoints
const authRateLimit = createRateLimit(
  15 * 60 * 1000, // 15 minutes
  5, // limit each IP to 5 requests per windowMs
  'Too many authentication attempts, please try again later'
);

const generalRateLimit = createRateLimit(
  15 * 60 * 1000, // 15 minutes
  100, // limit each IP to 100 requests per windowMs
  'Too many requests, please try again later'
);

module.exports = {
  authenticateToken,
  optionalAuth,
  authRateLimit,
  generalRateLimit
};