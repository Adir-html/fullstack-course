require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');

// Import routes
const booksRoutes = require('./routes/books');
const authRoutes = require('./routes/auth');
const reviewRoutes = require('./routes/reviews');
const { generalRateLimit } = require('./middleware/auth');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-frontend-domain.com'] 
    : ['http://localhost:3000', 'http://localhost:3001', 'http://127.0.0.1:3000'],
  credentials: true
}));

// Rate limiting
app.use(generalRateLimit);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging middleware
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`${timestamp} - ${req.method} ${req.path} - IP: ${req.ip}`);
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'BookVerse API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development'
  });
});

// API routes
app.use('/books', booksRoutes);
app.use('/auth', authRoutes);
app.use('/', reviewRoutes); // Review routes are at root level for the specified endpoints

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to BookVerse API',
    description: 'A Node.js RESTful Review Hub for books',
    version: '1.0.0',
    endpoints: {
      books: {
        'GET /books': 'Get all books',
        'GET /books/isbn/:isbn': 'Get book by ISBN',
        'GET /books/author/:author': 'Get books by author',
        'GET /books/title/:title': 'Get books by title',
        'GET /books/review/:isbn': 'Get reviews for a book'
      },
      auth: {
        'POST /auth/register': 'Register a new user',
        'POST /auth/login': 'Login user',
        'GET /auth/profile': 'Get user profile (requires auth)'
      },
      reviews: {
        'PUT /books/review/:isbn': 'Add/modify review (requires auth)',
        'DELETE /books/review/:isbn': 'Delete review (requires auth)',
        'GET /my-reviews': 'Get user reviews (requires auth)'
      }
    },
    documentation: 'See README.md for complete API documentation'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error occurred:', err);
  
  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'Invalid token'
    });
  }
  
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Token expired'
    });
  }
  
  // Validation errors
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      details: err.message
    });
  }
  
  // Default error
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
    suggestion: 'Check the API documentation for available endpoints'
  });
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('Process terminated');
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received. Shutting down gracefully...');
  server.close(() => {
    console.log('Process terminated');
  });
});

// Start server
const server = app.listen(PORT, () => {
  console.log('🚀 BookVerse API Server Started!');
  console.log('=' .repeat(50));
  console.log(`📍 Server running on: http://localhost:${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`📚 API Version: v1`);
  console.log('=' .repeat(50));
  console.log('📖 Available endpoints:');
  console.log(`   GET  http://localhost:${PORT}/ - API info`);
  console.log(`   GET  http://localhost:${PORT}/health - Health check`);
  console.log(`   GET  http://localhost:${PORT}/books - Get all books`);
  console.log(`   POST http://localhost:${PORT}/auth/register - Register`);
  console.log(`   POST http://localhost:${PORT}/auth/login - Login`);
  console.log('=' .repeat(50));
  console.log('📊 To test with Axios client: npm run client');
  console.log('📋 Check README.md for complete documentation');
  console.log('');
});

module.exports = app;