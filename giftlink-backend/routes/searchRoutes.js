const express = require('express');
const { connectToDatabase, getDatabase } = require('../models/db');

const router = express.Router();

// GET /api/gifts/search - Search gifts with filters
router.get('/', async (req, res) => {
    try {
        const {
            category,
            priceMin,
            priceMax,
            name,
            description,
            tags,
            sortBy = 'createdAt',
            sortOrder = 'desc',
            page = 1,
            limit = 10
        } = req.query;

        await connectToDatabase();
        const db = getDatabase();
        const giftsCollection = db.collection('gifts');

        // Build search filter
        let filter = {};

        // Category filter (case-insensitive)
        if (category) {
            filter.category = { $regex: new RegExp(category, 'i') };
        }

        // Price range filter
        if (priceMin || priceMax) {
            filter.price = {};
            if (priceMin) {
                filter.price.$gte = parseFloat(priceMin);
            }
            if (priceMax) {
                filter.price.$lte = parseFloat(priceMax);
            }
        }

        // Name search (case-insensitive partial match)
        if (name) {
            filter.name = { $regex: new RegExp(name, 'i') };
        }

        // Description search (case-insensitive partial match)
        if (description) {
            filter.description = { $regex: new RegExp(description, 'i') };
        }

        // Tags filter (case-insensitive, matches any tag in array)
        if (tags) {
            const tagArray = tags.split(',').map(tag => tag.trim());
            filter.tags = { $in: tagArray.map(tag => new RegExp(tag, 'i')) };
        }

        // Build sort options
        const sortOptions = {};
        const validSortFields = ['name', 'price', 'category', 'createdAt', 'updatedAt'];
        if (validSortFields.includes(sortBy)) {
            sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;
        } else {
            sortOptions.createdAt = -1; // Default sort
        }

        // Pagination
        const pageNum = Math.max(1, parseInt(page));
        const limitNum = Math.min(50, Math.max(1, parseInt(limit))); // Max 50 items per page
        const skip = (pageNum - 1) * limitNum;

        // Execute search with pagination
        const gifts = await giftsCollection
            .find(filter)
            .sort(sortOptions)
            .skip(skip)
            .limit(limitNum)
            .toArray();

        // Get total count for pagination info
        const totalCount = await giftsCollection.countDocuments(filter);
        const totalPages = Math.ceil(totalCount / limitNum);

        res.status(200).json({
            success: true,
            data: gifts,
            pagination: {
                currentPage: pageNum,
                totalPages,
                totalItems: totalCount,
                itemsPerPage: limitNum,
                hasNextPage: pageNum < totalPages,
                hasPrevPage: pageNum > 1
            },
            filters: {
                category,
                priceMin,
                priceMax,
                name,
                description,
                tags,
                sortBy,
                sortOrder
            }
        });

    } catch (error) {
        console.error('Error searching gifts:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to search gifts',
            error: error.message
        });
    }
});

// GET /api/gifts/search/categories - Get all available categories
router.get('/categories', async (req, res) => {
    try {
        await connectToDatabase();
        const db = getDatabase();
        const giftsCollection = db.collection('gifts');

        const categories = await giftsCollection.distinct('category');

        res.status(200).json({
            success: true,
            data: categories.filter(cat => cat), // Remove null/undefined values
            count: categories.length
        });

    } catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch categories',
            error: error.message
        });
    }
});

// GET /api/gifts/search/tags - Get all available tags
router.get('/tags', async (req, res) => {
    try {
        await connectToDatabase();
        const db = getDatabase();
        const giftsCollection = db.collection('gifts');

        // Use aggregation to get all unique tags from all documents
        const tagsPipeline = [
            { $unwind: '$tags' },
            { $group: { _id: '$tags' } },
            { $sort: { _id: 1 } }
        ];

        const tagsResult = await giftsCollection.aggregate(tagsPipeline).toArray();
        const tags = tagsResult.map(item => item._id).filter(tag => tag);

        res.status(200).json({
            success: true,
            data: tags,
            count: tags.length
        });

    } catch (error) {
        console.error('Error fetching tags:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch tags',
            error: error.message
        });
    }
});

// GET /api/gifts/search/price-range - Get price range statistics
router.get('/price-range', async (req, res) => {
    try {
        await connectToDatabase();
        const db = getDatabase();
        const giftsCollection = db.collection('gifts');

        const priceStats = await giftsCollection.aggregate([
            {
                $group: {
                    _id: null,
                    minPrice: { $min: '$price' },
                    maxPrice: { $max: '$price' },
                    avgPrice: { $avg: '$price' },
                    count: { $sum: 1 }
                }
            }
        ]).toArray();

        if (priceStats.length === 0) {
            return res.status(200).json({
                success: true,
                data: {
                    minPrice: 0,
                    maxPrice: 0,
                    avgPrice: 0,
                    count: 0
                }
            });
        }

        const stats = priceStats[0];
        delete stats._id;

        res.status(200).json({
            success: true,
            data: {
                ...stats,
                avgPrice: Math.round(stats.avgPrice * 100) / 100 // Round to 2 decimal places
            }
        });

    } catch (error) {
        console.error('Error fetching price range:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch price range',
            error: error.message
        });
    }
});

module.exports = router;