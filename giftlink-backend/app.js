const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

// Import routes
const giftRoutes = require('./routes/giftRoutes');
const searchRoutes = require('./routes/searchRoutes');
const authRoutes = require('./routes/authRoutes');

// Import database connection
const { connectToDatabase, closeConnection } = require('./models/db');

// Import sentiment analysis
const { analyzeSentiment, analyzeGiftSentiment, batchAnalyzeSentiment } = require('./sentiment');

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: {
        success: false,
        message: 'Too many requests from this IP, please try again later.'
    }
});
app.use(limiter);

// CORS configuration
const corsOptions = {
    origin: process.env.FRONTEND_URL || ['http://localhost:3000', 'http://localhost:3001'],
    credentials: true,
    optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging middleware
app.use(morgan('combined'));

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'GiftLink API is running',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development'
    });
});

// API Routes
app.use('/api/gifts', giftRoutes);
app.use('/api/gifts/search', searchRoutes); // Route for /api/gifts/search as specified
app.use('/api/auth', authRoutes);

// Sentiment Analysis Routes
app.post('/api/sentiment/analyze', (req, res) => {
    try {
        const { text } = req.body;
        
        if (!text) {
            return res.status(400).json({
                success: false,
                message: 'Text is required for sentiment analysis'
            });
        }
        
        const result = analyzeSentiment(text);
        
        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Error in sentiment analysis:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to analyze sentiment',
            error: error.message
        });
    }
});

app.post('/api/sentiment/analyze-gift', (req, res) => {
    try {
        const { text } = req.body;
        
        if (!text) {
            return res.status(400).json({
                success: false,
                message: 'Text is required for gift sentiment analysis'
            });
        }
        
        const result = analyzeGiftSentiment(text);
        
        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Error in gift sentiment analysis:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to analyze gift sentiment',
            error: error.message
        });
    }
});

app.post('/api/sentiment/batch-analyze', (req, res) => {
    try {
        const { texts } = req.body;
        
        if (!texts || !Array.isArray(texts)) {
            return res.status(400).json({
                success: false,
                message: 'Texts array is required for batch sentiment analysis'
            });
        }
        
        if (texts.length > 50) {
            return res.status(400).json({
                success: false,
                message: 'Maximum 50 texts allowed for batch analysis'
            });
        }
        
        const results = batchAnalyzeSentiment(texts);
        
        res.status(200).json({
            success: true,
            data: results,
            count: results.length
        });
    } catch (error) {
        console.error('Error in batch sentiment analysis:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to perform batch sentiment analysis',
            error: error.message
        });
    }
});

// API Documentation endpoint
app.get('/api/docs', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'GiftLink API Documentation',
        version: '1.0.0',
        endpoints: {
            gifts: {
                'GET /api/gifts': 'Get all gifts',
                'GET /api/gifts/:id': 'Get gift by ID',
                'POST /api/gifts': 'Create new gift',
                'PUT /api/gifts/:id': 'Update gift',
                'DELETE /api/gifts/:id': 'Delete gift'
            },
            search: {
                'GET /api/gifts/search': 'Search gifts with filters',
                'GET /api/gifts/search/categories': 'Get all categories',
                'GET /api/gifts/search/tags': 'Get all tags',
                'GET /api/gifts/search/price-range': 'Get price range statistics'
            },
            auth: {
                'POST /api/auth/register': 'Register new user',
                'POST /api/auth/login': 'Login user',
                'GET /api/auth/profile': 'Get user profile (protected)',
                'PUT /api/auth/profile': 'Update user profile (protected)',
                'POST /api/auth/change-password': 'Change password (protected)'
            },
            sentiment: {
                'POST /api/sentiment/analyze': 'Analyze text sentiment',
                'POST /api/sentiment/analyze-gift': 'Analyze gift-specific sentiment',
                'POST /api/sentiment/batch-analyze': 'Batch analyze multiple texts'
            },
            utility: {
                'GET /health': 'API health check',
                'GET /api/docs': 'API documentation'
            }
        }
    });
});

// 404 handler for undefined API routes
app.all('/api/*', (req, res) => {
    res.status(404).json({
        success: false,
        message: `API endpoint ${req.method} ${req.path} not found`,
        availableEndpoints: '/api/docs'
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Global error handler:', err);
    
    // Handle different types of errors
    if (err.name === 'ValidationError') {
        return res.status(400).json({
            success: false,
            message: 'Validation Error',
            errors: err.errors
        });
    }
    
    if (err.name === 'MongoError' || err.name === 'MongoServerError') {
        return res.status(500).json({
            success: false,
            message: 'Database Error',
            error: process.env.NODE_ENV === 'development' ? err.message : 'Internal database error'
        });
    }
    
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
    
    // Default error response
    res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Internal Server Error',
        error: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
});

// Initialize database connection and start server
async function startServer() {
    try {
        await connectToDatabase();
        console.log('Database connected successfully');
        
        const server = app.listen(PORT, () => {
            console.log(`GiftLink API server is running on port ${PORT}`);
            console.log(`Health check: http://localhost:${PORT}/health`);
            console.log(`API Documentation: http://localhost:${PORT}/api/docs`);
            console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
        });
        
        // Graceful shutdown
        process.on('SIGTERM', async () => {
            console.log('SIGTERM received, shutting down gracefully');
            server.close(async () => {
                await closeConnection();
                console.log('Server and database connections closed');
                process.exit(0);
            });
        });
        
        process.on('SIGINT', async () => {
            console.log('SIGINT received, shutting down gracefully');
            server.close(async () => {
                await closeConnection();
                console.log('Server and database connections closed');
                process.exit(0);
            });
        });
        
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

// Start the server
if (require.main === module) {
    startServer();
}

module.exports = app;