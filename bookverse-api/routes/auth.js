const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');
const { authRateLimit } = require('../middleware/auth');

// Helper function to load and save data
const loadData = () => {
  try {
    const data = fs.readFileSync(path.join(__dirname, '../data/books.json'), 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading data:', error);
    return { books: {}, reviews: {}, users: {} };
  }
};

const saveData = (data) => {
  try {
    fs.writeFileSync(
      path.join(__dirname, '../data/books.json'), 
      JSON.stringify(data, null, 2)
    );
    return true;
  } catch (error) {
    console.error('Error saving data:', error);
    return false;
  }
};

// Input validation helpers
const validateRegistration = (req, res, next) => {
  const { username, password, email } = req.body;
  
  if (!username || !password || !email) {
    return res.status(400).json({
      success: false,
      message: 'Username, password, and email are required'
    });
  }
  
  if (username.length < 3) {
    return res.status(400).json({
      success: false,
      message: 'Username must be at least 3 characters long'
    });
  }
  
  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 6 characters long'
    });
  }
  
  // Simple email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address'
    });
  }
  
  next();
};

const validateLogin = (req, res, next) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username and password are required'
    });
  }
  
  next();
};

// Task 6: Register New user (3 Points)
router.post('/register', authRateLimit, validateRegistration, async (req, res) => {
  try {
    const { username, password, email, firstName, lastName } = req.body;
    const data = loadData();
    
    // Check if user already exists
    if (data.users[username]) {
      return res.status(400).json({
        success: false,
        message: 'Username already exists'
      });
    }
    
    // Check if email is already registered
    const existingUser = Object.values(data.users).find(user => user.email === email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered'
      });
    }
    
    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    // Create new user
    const newUser = {
      username,
      email,
      firstName: firstName || '',
      lastName: lastName || '',
      password: hashedPassword,
      createdAt: new Date().toISOString(),
      isActive: true
    };
    
    // Save user
    data.users[username] = newUser;
    
    if (!saveData(data)) {
      return res.status(500).json({
        success: false,
        message: 'Error saving user data'
      });
    }
    
    // Return user data without password
    const { password: _, ...userResponse } = newUser;
    
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: userResponse
      }
    });
    
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Error during registration',
      error: error.message
    });
  }
});

// Task 7: Login as a Registered user (3 Points)
router.post('/login', authRateLimit, validateLogin, async (req, res) => {
  try {
    const { username, password } = req.body;
    const data = loadData();
    
    // Check if user exists
    const user = data.users[username];
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password'
      });
    }
    
    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account is deactivated'
      });
    }
    
    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password'
      });
    }
    
    // Generate JWT token
    const tokenPayload = {
      username: user.username,
      email: user.email
    };
    
    const token = jwt.sign(
      tokenPayload,
      process.env.JWT_SECRET,
      { 
        expiresIn: process.env.JWT_EXPIRES_IN || '24h',
        issuer: 'bookverse-api',
        audience: 'bookverse-users'
      }
    );
    
    // Update last login
    data.users[username].lastLogin = new Date().toISOString();
    saveData(data);
    
    // Return user data without password
    const { password: _, ...userResponse } = user;
    
    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: userResponse,
        token,
        expiresIn: process.env.JWT_EXPIRES_IN || '24h'
      }
    });
    
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Error during login',
      error: error.message
    });
  }
});

// Get user profile (bonus endpoint)
router.get('/profile', require('../middleware/auth').authenticateToken, (req, res) => {
  try {
    const data = loadData();
    const user = data.users[req.user.username];
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    const { password: _, ...userResponse } = user;
    
    res.json({
      success: true,
      message: 'Profile retrieved successfully',
      data: userResponse
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving profile',
      error: error.message
    });
  }
});

module.exports = router;